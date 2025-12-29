package com.jee.notification.dto;

import java.util.Map;

public class NotificationRequest {
    private Long userId;
    private String type;
    private String subject;
    private String message;
    private String email;
    private Long eventId;
    private Long reservationId;
    private Integer quantity;
    private String transactionId;

    public NotificationRequest() {}

    public NotificationRequest(Long userId, String type, String subject, String message) {
        this.userId = userId;
        this.type = type;
        this.subject = subject;
        this.message = message;
    }

    public static NotificationRequest fromMap(Map<String, Object> map) {
        NotificationRequest request = new NotificationRequest();
        if (map.get("userId") != null) {
            request.userId = ((Number) map.get("userId")).longValue();
        }
        request.type = (String) map.get("type");
        request.subject = (String) map.get("subject");
        request.message = (String) map.get("message");
        request.email = (String) map.get("email");
        if (map.get("eventId") != null) {
            request.eventId = ((Number) map.get("eventId")).longValue();
        }
        if (map.get("reservationId") != null) {
            request.reservationId = ((Number) map.get("reservationId")).longValue();
        }
        if (map.get("quantity") != null) {
            request.quantity = ((Number) map.get("quantity")).intValue();
        }
        request.transactionId = (String) map.get("transactionId");
        return request;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Long getEventId() {
        return eventId;
    }

    public void setEventId(Long eventId) {
        this.eventId = eventId;
    }

    public Long getReservationId() {
        return reservationId;
    }

    public void setReservationId(Long reservationId) {
        this.reservationId = reservationId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
}
