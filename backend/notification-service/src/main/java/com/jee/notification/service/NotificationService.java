package com.jee.notification.service;

import com.jee.notification.dto.NotificationRequest;
import com.jee.notification.feign.EventServiceClient;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Service
public class NotificationService {
    private final JavaMailSender mailSender;
    private final EventServiceClient eventServiceClient;

    public NotificationService(JavaMailSender mailSender, EventServiceClient eventServiceClient) {
        this.mailSender = mailSender;
        this.eventServiceClient = eventServiceClient;
    }

    public void sendEmail(NotificationRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            
            // Utiliser l'email fourni ou un email par défaut
            String recipientEmail = request.getEmail();
            if (recipientEmail == null || recipientEmail.isEmpty()) {
                recipientEmail = "user@example.com"; // Fallback si aucun email fourni
                System.err.println("Warning: No email provided for user " + request.getUserId() + ", using default email");
            }
            
            message.setTo(recipientEmail);
            message.setSubject(request.getSubject());
            message.setText(request.getMessage());
            message.setFrom("noreply@eventplatform.com");

            mailSender.send(message);
            System.out.println("Email sent successfully to " + recipientEmail + " (user " + request.getUserId() + ")");
        } catch (Exception e) {
            System.err.println("Failed to send email: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public void sendNotification(NotificationRequest request) {
        if ("RESERVATION_CONFIRMATION".equals(request.getType()) || 
            "PAYMENT_CONFIRMATION".equals(request.getType())) {
            // Pour les confirmations de paiement, toujours essayer d'envoyer un email de ticket détaillé
            if ("PAYMENT_CONFIRMATION".equals(request.getType())) {
                // Si on a l'eventId, envoyer un email de ticket détaillé
                if (request.getEventId() != null) {
                    sendTicketEmail(request);
                } else {
                    // Sinon, envoyer un email basique mais informatif
                    System.err.println("Warning: No eventId provided for payment confirmation notification, sending basic email");
                    sendEmail(request);
                }
            } else {
                // Pour les confirmations de réservation, envoyer un email simple
                sendEmail(request);
            }
        }
    }

    private void sendTicketEmail(NotificationRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            
            // Utiliser l'email fourni ou un email par défaut
            String recipientEmail = request.getEmail();
            if (recipientEmail == null || recipientEmail.isEmpty()) {
                recipientEmail = "user@example.com";
                System.err.println("Warning: No email provided for user " + request.getUserId() + ", using default email");
            }
            
            message.setTo(recipientEmail);
            message.setFrom("noreply@eventplatform.com");
            
            // Récupérer les détails de l'événement
            Map<String, Object> event = null;
            try {
                event = eventServiceClient.getEventById(request.getEventId());
            } catch (Exception e) {
                System.err.println("Failed to fetch event details: " + e.getMessage());
            }
            
            // Créer le contenu de l'email avec les détails du ticket
            String subject = "Vos tickets d'événement - Confirmation de paiement";
            String emailBody = buildTicketEmailBody(request, event);
            
            message.setSubject(subject);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("Ticket email sent successfully to " + recipientEmail + " (user " + request.getUserId() + ")");
        } catch (Exception e) {
            System.err.println("Failed to send ticket email: " + e.getMessage());
            e.printStackTrace();
            // En cas d'erreur, essayer d'envoyer un email simple
            sendEmail(request);
        }
    }

    private String buildTicketEmailBody(NotificationRequest request, Map<String, Object> event) {
        StringBuilder body = new StringBuilder();
        
        body.append("Bonjour,\n\n");
        body.append("Votre paiement a été confirmé avec succès !\n\n");
        body.append("Vous trouverez ci-dessous les détails de vos tickets.\n\n");
        
        if (event != null) {
            body.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
            body.append("DÉTAILS DE VOS TICKETS\n");
            body.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
            
            body.append("Événement: ").append(event.get("title")).append("\n");
            body.append("Description: ").append(event.get("description")).append("\n\n");
            
            // Format des dates
            if (event.get("startDate") != null) {
                try {
                    LocalDateTime startDate = LocalDateTime.parse(event.get("startDate").toString());
                    body.append("Date de début: ").append(startDate.format(DateTimeFormatter.ofPattern("dd/MM/yyyy à HH:mm"))).append("\n");
                } catch (Exception e) {
                    body.append("Date de début: ").append(event.get("startDate")).append("\n");
                }
            }
            
            if (event.get("endDate") != null) {
                try {
                    LocalDateTime endDate = LocalDateTime.parse(event.get("endDate").toString());
                    body.append("Date de fin: ").append(endDate.format(DateTimeFormatter.ofPattern("dd/MM/yyyy à HH:mm"))).append("\n");
                } catch (Exception e) {
                    body.append("Date de fin: ").append(event.get("endDate")).append("\n");
                }
            }
            
            body.append("Lieu: ").append(event.get("location")).append("\n");
            
            if (request.getQuantity() != null) {
                body.append("Nombre de tickets: ").append(request.getQuantity()).append("\n");
            }
            
            if (event.get("price") != null) {
                BigDecimal price = new BigDecimal(event.get("price").toString());
                body.append("Prix unitaire: ").append(String.format("%.2f", price)).append(" €\n");
                
                if (request.getQuantity() != null) {
                    BigDecimal totalPrice = price.multiply(BigDecimal.valueOf(request.getQuantity()));
                    body.append("Prix total: ").append(String.format("%.2f", totalPrice)).append(" €\n");
                }
            }
            
            body.append("\n");
        }
        
        body.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
        body.append("INFORMATIONS DE TRANSACTION\n");
        body.append("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
        
        if (request.getTransactionId() != null) {
            body.append("ID de transaction: ").append(request.getTransactionId()).append("\n");
        }
        
        if (request.getReservationId() != null) {
            body.append("ID de réservation: ").append(request.getReservationId()).append("\n");
        }
        
        body.append("\n");
        body.append("Merci pour votre achat !\n\n");
        body.append("Présentez ce billet à l'entrée de l'événement.\n\n");
        body.append("Cordialement,\n");
        body.append("L'équipe Event Platform");
        
        return body.toString();
    }
}
