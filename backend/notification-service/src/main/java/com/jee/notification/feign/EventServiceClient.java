package com.jee.notification.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

@FeignClient(name = "event-service")
public interface EventServiceClient {
    @GetMapping("/api/events/public/{id}")
    Map<String, Object> getEventById(@PathVariable Long id);
}

