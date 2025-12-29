package com.jee.payment.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {
    @GetMapping("/api/reservations/{id}")
    Map<String, Object> getReservationById(@PathVariable Long id);

    @PutMapping("/api/reservations/{id}/confirm")
    void confirmReservation(@PathVariable Long id);

    @PostMapping("/api/reservations/internal")
    Map<String, Object> createReservation(@RequestBody Map<String, Object> reservationRequest);

    @DeleteMapping("/api/reservations/{id}/pending")
    void deleteReservation(@PathVariable Long id);
}
