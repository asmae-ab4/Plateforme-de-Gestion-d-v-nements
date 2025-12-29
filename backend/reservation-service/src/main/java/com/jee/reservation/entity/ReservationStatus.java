package com.jee.reservation.entity;

public enum ReservationStatus {
    PENDING,    // En attente de paiement
    CONFIRMED,  // Confirmée (paiement réussi)
    CANCELLED   // Annulée
}
