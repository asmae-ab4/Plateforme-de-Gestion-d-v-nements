package com.jee.payment.dto;

import jakarta.validation.constraints.NotNull;

public class PaymentRequest {
    @NotNull(message = "Reservation ID is required")
    private Long reservationId;

    public PaymentRequest() {}

    public PaymentRequest(Long reservationId) {
        this.reservationId = reservationId;
    }

    public Long getReservationId() {
        return reservationId;
    }

    public void setReservationId(Long reservationId) {
        this.reservationId = reservationId;
    }
}
