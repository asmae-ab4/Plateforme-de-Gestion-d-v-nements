package com.jee.event.controller;

import com.jee.event.dto.EventRequest;
import com.jee.event.entity.Event;
import com.jee.event.service.EventService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    // Endpoints pour utilisateurs authentifiés (USER et ORGANIZER)
    @GetMapping("/all")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<List<Event>> getAllActiveEvents() {
        return ResponseEntity.ok(eventService.getAllActiveEvents());
    }

    @GetMapping("/upcoming")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<List<Event>> getUpcomingEvents() {
        return ResponseEntity.ok(eventService.getUpcomingEvents());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ORGANIZER')")
    public ResponseEntity<?> getEventById(@PathVariable Long id) {
        return eventService.getEventById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Endpoint public pour les appels inter-services (sans authentification)
    @GetMapping("/public/{id}")
    public ResponseEntity<?> getEventByIdPublic(@PathVariable Long id) {
        return eventService.getEventById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Endpoints pour organisateurs
    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> createEvent(@Valid @RequestBody EventRequest request) {
        try {
            Long organizerId = getCurrentUserId();
            Event event = eventService.createEvent(request, organizerId);
            return ResponseEntity.status(HttpStatus.CREATED).body(event);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> updateEvent(@PathVariable Long id, @Valid @RequestBody EventRequest request) {
        try {
            Long organizerId = getCurrentUserId();
            Event event = eventService.updateEvent(id, request, organizerId);
            return ResponseEntity.ok(event);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> deleteEvent(@PathVariable Long id) {
        try {
            Long organizerId = getCurrentUserId();
            eventService.deleteEvent(id, organizerId);
            return ResponseEntity.ok(Map.of("message", "Event deleted successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(e.getMessage());
        }
    }

    @GetMapping("/my-events")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<List<Event>> getMyEvents() {
        Long organizerId = getCurrentUserId();
        return ResponseEntity.ok(eventService.getEventsByOrganizer(organizerId));
    }

    @PutMapping("/{id}/tickets/decrease")
    public ResponseEntity<?> decreaseAvailableTickets(@PathVariable Long id, @RequestParam Integer quantity) {
        try {
            eventService.decreaseAvailableTickets(id, quantity);
            return ResponseEntity.ok(Map.of("message", "Tickets decreased successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{id}/tickets/increase")
    public ResponseEntity<?> increaseAvailableTickets(@PathVariable Long id, @RequestParam Integer quantity) {
        try {
            eventService.increaseAvailableTickets(id, quantity);
            return ResponseEntity.ok(Map.of("message", "Tickets increased successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // Méthode helper pour obtenir l'ID de l'utilisateur actuel
    private Long getCurrentUserId() {
        org.springframework.security.core.Authentication authentication = 
            org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getName() != null) {
            // L'ID utilisateur est stocké dans le principal (nom de l'authentification)
            try {
                return Long.parseLong(authentication.getName());
            } catch (NumberFormatException e) {
                // Si ce n'est pas un nombre, retourner 1L par défaut (à améliorer avec user-service)
                return 1L;
            }
        }
        return 1L; // Par défaut si pas d'authentification
    }
}
