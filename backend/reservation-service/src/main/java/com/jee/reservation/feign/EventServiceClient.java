package com.jee.reservation.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Map;

@FeignClient(name = "event-service")
public interface EventServiceClient {
    @GetMapping("/api/events/public/{id}")
    Map<String, Object> getEventById(@PathVariable Long id);

    @PutMapping("/api/events/{id}/tickets/decrease")
    void decreaseAvailableTickets(@PathVariable Long id, @RequestParam Integer quantity);

    @PutMapping("/api/events/{id}/tickets/increase")
    void increaseAvailableTickets(@PathVariable Long id, @RequestParam Integer quantity);
}
