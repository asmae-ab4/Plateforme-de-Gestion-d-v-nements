package com.jee.event.service;

import com.jee.event.dto.EventRequest;
import com.jee.event.entity.Event;
import com.jee.event.repository.EventRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class EventService {
    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public Event createEvent(EventRequest request, Long organizerId) {
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new RuntimeException("End date must be after start date");
        }

        Event event = new Event();
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setStartDate(request.getStartDate());
        event.setEndDate(request.getEndDate());
        event.setLocation(request.getLocation());
        event.setPrice(request.getPrice());
        event.setTotalTickets(request.getTotalTickets());
        event.setOrganizerId(organizerId);
        event.setActive(true);

        return eventRepository.save(event);
    }

    public Event updateEvent(Long eventId, EventRequest request, Long organizerId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Vérification de propriété : seul l'organisateur peut modifier
        if (!event.getOrganizerId().equals(organizerId)) {
            throw new RuntimeException("You are not authorized to modify this event");
        }

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new RuntimeException("End date must be after start date");
        }

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setStartDate(request.getStartDate());
        event.setEndDate(request.getEndDate());
        event.setLocation(request.getLocation());
        event.setPrice(request.getPrice());
        event.setTotalTickets(request.getTotalTickets());

        return eventRepository.save(event);
    }

    public void deleteEvent(Long eventId, Long organizerId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Vérification de propriété : seul l'organisateur peut supprimer
        if (!event.getOrganizerId().equals(organizerId)) {
            throw new RuntimeException("You are not authorized to delete this event");
        }

        eventRepository.delete(event);
    }

    public List<Event> getAllActiveEvents() {
        return eventRepository.findByActiveTrue();
    }

    public List<Event> getUpcomingEvents() {
        return eventRepository.findByActiveTrueAndStartDateAfter(LocalDateTime.now());
    }

    public Optional<Event> getEventById(Long id) {
        return eventRepository.findById(id);
    }

    public List<Event> getEventsByOrganizer(Long organizerId) {
        return eventRepository.findByOrganizerId(organizerId);
    }

    public void decreaseAvailableTickets(Long eventId, Integer quantity) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        event.setAvailableTickets(event.getAvailableTickets() - quantity);
        eventRepository.save(event);
    }

    public void increaseAvailableTickets(Long eventId, Integer quantity) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        event.setAvailableTickets(event.getAvailableTickets() + quantity);
        eventRepository.save(event);
    }
}
