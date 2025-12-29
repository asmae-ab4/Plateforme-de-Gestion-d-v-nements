package com.jee.reservation.service;

import com.jee.reservation.dto.ReservationRequest;
import com.jee.reservation.entity.Reservation;
import com.jee.reservation.entity.ReservationStatus;
import com.jee.reservation.feign.EventServiceClient;
import com.jee.reservation.repository.ReservationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class ReservationService {
    private static final int MAX_TICKETS_PER_USER_PER_EVENT = 4;

    private final ReservationRepository reservationRepository;
    private final EventServiceClient eventServiceClient;

    public ReservationService(ReservationRepository reservationRepository, 
                             EventServiceClient eventServiceClient) {
        this.reservationRepository = reservationRepository;
        this.eventServiceClient = eventServiceClient;
    }

    public Reservation createReservation(ReservationRequest request, Long userId) {
        // Vérifier que l'événement existe et a des places disponibles
        Map<String, Object> event = eventServiceClient.getEventById(request.getEventId());
        if (event == null) {
            throw new RuntimeException("Event not found");
        }

        Integer availableTickets = (Integer) event.get("availableTickets");
        if (availableTickets == null || availableTickets < request.getQuantity()) {
            throw new RuntimeException("Not enough tickets available");
        }

        // Vérifier la limite de 4 tickets maximum par utilisateur et par événement
        Optional<Reservation> existingReservation = reservationRepository.findByUserIdAndEventId(userId, request.getEventId());
        int currentQuantity = existingReservation.map(Reservation::getQuantity).orElse(0);
        int newTotalQuantity = currentQuantity + request.getQuantity();

        if (newTotalQuantity > MAX_TICKETS_PER_USER_PER_EVENT) {
            throw new RuntimeException(
                String.format("Maximum %d tickets allowed per user per event. You already have %d tickets for this event.",
                    MAX_TICKETS_PER_USER_PER_EVENT, currentQuantity)
            );
        }

        // Si une réservation existe déjà, mettre à jour la quantité
        Reservation reservation;
        if (existingReservation.isPresent()) {
            reservation = existingReservation.get();
            reservation.setQuantity(newTotalQuantity);
            reservation.setEmail(request.getEmail()); // Mettre à jour l'email
        } else {
            reservation = new Reservation(userId, request.getEventId(), request.getQuantity(), request.getEmail());
        }

        reservation.setStatus(ReservationStatus.PENDING);
        reservation = reservationRepository.save(reservation);

        // Décrémenter les tickets disponibles
        eventServiceClient.decreaseAvailableTickets(request.getEventId(), request.getQuantity());

        return reservation;
    }

    public void confirmReservation(Long reservationId) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));
        reservation.setStatus(ReservationStatus.CONFIRMED);
        reservationRepository.save(reservation);
    }

    public void cancelReservation(Long reservationId, Long userId) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));

        // Vérifier que l'utilisateur est propriétaire de la réservation
        if (!reservation.getUserId().equals(userId)) {
            throw new RuntimeException("You are not authorized to cancel this reservation");
        }

        // Restaurer les tickets disponibles
        eventServiceClient.increaseAvailableTickets(reservation.getEventId(), reservation.getQuantity());

        reservation.setStatus(ReservationStatus.CANCELLED);
        reservationRepository.save(reservation);
    }

    public List<Reservation> getUserReservations(Long userId) {
        return reservationRepository.findByUserId(userId);
    }

    public List<Reservation> getEventReservations(Long eventId) {
        return reservationRepository.findByEventId(eventId);
    }

    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }

    /**
     * Supprime complètement une réservation non confirmée.
     * Utilisé pour annuler une réservation créée mais non payée.
     * Ne restaure PAS les tickets disponibles car la réservation n'a jamais été confirmée.
     */
    public void deletePendingReservation(Long reservationId) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));
        
        // Ne supprimer que les réservations en attente
        if (reservation.getStatus() != ReservationStatus.PENDING) {
            throw new RuntimeException("Cannot delete non-pending reservation");
        }
        
        // Restaurer les tickets disponibles avant de supprimer
        eventServiceClient.increaseAvailableTickets(reservation.getEventId(), reservation.getQuantity());
        
        // Supprimer la réservation
        reservationRepository.delete(reservation);
    }
}
