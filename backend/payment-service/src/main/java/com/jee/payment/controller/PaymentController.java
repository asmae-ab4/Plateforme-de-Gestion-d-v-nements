package com.jee.payment.controller;

import com.jee.payment.dto.PaymentRequest;
import com.jee.payment.dto.ReservationAndPaymentRequest;
import com.jee.payment.entity.Payment;
import com.jee.payment.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> processPayment(@Valid @RequestBody PaymentRequest request) {
        try {
            Long userId = getCurrentUserId();
            Payment payment = paymentService.processPayment(request, userId);
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/with-reservation")
    public ResponseEntity<?> createReservationAndPayment(@Valid @RequestBody ReservationAndPaymentRequest request) {
        try {
            Long userId = getCurrentUserId();
            Payment payment = paymentService.createReservationAndPayment(request, userId);
            return ResponseEntity.ok(payment);
        } catch (Exception e) {
            // Logger l'erreur pour le débogage
            System.err.println("Error in createReservationAndPayment: " + e.getMessage());
            e.printStackTrace();
            // Retourner un message d'erreur clair
            String errorMessage = e.getMessage() != null ? e.getMessage() : "Erreur lors du paiement. Veuillez réessayer.";
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorMessage);
        }
    }

    @GetMapping("/my-payments")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<List<Payment>> getMyPayments() {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(paymentService.getUserPayments(userId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/reservation/{reservationId}")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> getPaymentByReservationId(@PathVariable Long reservationId) {
        return paymentService.getPaymentByReservationId(reservationId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() != null) {
            try {
                // Le principal contient l'ID utilisateur envoyé par l'API Gateway dans le header X-User-Id
                String userIdStr = authentication.getPrincipal().toString();
                return Long.parseLong(userIdStr);
            } catch (NumberFormatException e) {
                // Si ce n'est pas un nombre, retourner 1L par défaut
                return 1L;
            }
        }
        // Par défaut, retourner 1L si aucune authentification n'est trouvée
        return 1L;
    }
}
