package com.jee.reservation.repository;

import com.jee.reservation.entity.Reservation;
import com.jee.reservation.entity.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    List<Reservation> findByUserId(Long userId);
    List<Reservation> findByEventId(Long eventId);
    Optional<Reservation> findByUserIdAndEventId(Long userId, Long eventId);
    Integer countByUserIdAndEventId(Long userId, Long eventId);
    List<Reservation> findByStatus(ReservationStatus status);
}
