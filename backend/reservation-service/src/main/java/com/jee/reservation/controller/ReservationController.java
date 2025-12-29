package com.jee.reservation.controller;

import com.jee.reservation.dto.ReservationRequest;
import com.jee.reservation.entity.Reservation;
import com.jee.reservation.service.ReservationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> createReservation(@Valid @RequestBody ReservationRequest request) {
        try {
            Long userId = getCurrentUserId();
            Reservation reservation = reservationService.createReservation(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(reservation);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/my-reservations")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<List<Reservation>> getMyReservations() {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(reservationService.getUserReservations(userId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> getReservationById(@PathVariable Long id) {
        return reservationService.getReservationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> cancelReservation(@PathVariable Long id) {
        try {
            Long userId = getCurrentUserId();
            reservationService.cancelReservation(id, userId);
            return ResponseEntity.ok(Map.of("message", "Reservation cancelled successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }

    // Endpoint pour les organisateurs : voir les réservations de leurs événements
    @GetMapping("/event/{eventId}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<List<Reservation>> getEventReservations(@PathVariable Long eventId) {
        return ResponseEntity.ok(reservationService.getEventReservations(eventId));
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<?> confirmReservation(@PathVariable Long id) {
        try {
            reservationService.confirmReservation(id);
            return ResponseEntity.ok(Map.of("message", "Reservation confirmed successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}/pending")
    public ResponseEntity<?> deletePendingReservation(@PathVariable Long id) {
        try {
            reservationService.deletePendingReservation(id);
            return ResponseEntity.ok(Map.of("message", "Pending reservation deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // Endpoint interne pour les appels inter-services (sans authentification)
    @PostMapping("/internal")
    public ResponseEntity<?> createReservationInternal(@RequestBody Map<String, Object> request) {
        try {
            Long userId = ((Number) request.get("userId")).longValue();
            Long eventId = ((Number) request.get("eventId")).longValue();
            Integer quantity = ((Number) request.get("quantity")).intValue();
            String email = (String) request.get("email");
            
            ReservationRequest reservationRequest = new ReservationRequest();
            reservationRequest.setEventId(eventId);
            reservationRequest.setQuantity(quantity);
            reservationRequest.setEmail(email);
            
            Reservation reservation = reservationService.createReservation(reservationRequest, userId);
            
            // Retourner un Map pour correspondre à l'interface Feign
            Map<String, Object> response = new HashMap<>();
            response.put("id", reservation.getId());
            response.put("userId", reservation.getUserId());
            response.put("eventId", reservation.getEventId());
            response.put("quantity", reservation.getQuantity());
            response.put("email", reservation.getEmail());
            response.put("status", reservation.getStatus().toString());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    private Long getCurrentUserId() {
        // Note: Pour l'instant, on retourne un ID par défaut
        // À améliorer: Extraire l'ID depuis le token JWT ou appeler user-service
        // Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        // String username = authentication.getName();
        return 1L;
    }
}
