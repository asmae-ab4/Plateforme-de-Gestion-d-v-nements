# 📡 API Endpoints - Documentation

## 🔐 Authentification (User Service)

### POST `/api/auth/register`
Inscription d'un nouvel utilisateur.

**Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "USER" // ou "ORGANIZER"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "john_doe",
  "email": "john@example.com",
  "role": "USER",
  "userId": 1
}
```

### POST `/api/auth/login`
Connexion d'un utilisateur.

**Body:**
```json
{
  "username": "john_doe",
  "password": "password123"
}
```

**Response:** Même format que `/register`

### GET `/api/users/me`
Récupérer les informations de l'utilisateur connecté.

**Headers:** `Authorization: Bearer <token>`

---

## 🎫 Événements (Event Service)

### GET `/api/events/public/all`
Liste de tous les événements actifs (public).

### GET `/api/events/public/upcoming`
Liste des événements à venir (public).

### GET `/api/events/public/{id}`
Détails d'un événement (public).

### POST `/api/events`
Créer un événement (ORGANIZER uniquement).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "Concert Rock",
  "description": "Un super concert de rock",
  "startDate": "2024-12-25T20:00:00",
  "endDate": "2024-12-25T23:00:00",
  "location": "Paris, France",
  "price": 50.00,
  "totalTickets": 100
}
```

### PUT `/api/events/{id}`
Modifier un événement (ORGANIZER propriétaire uniquement).

**Headers:** `Authorization: Bearer <token>`

### DELETE `/api/events/{id}`
Supprimer un événement (ORGANIZER propriétaire uniquement).

**Headers:** `Authorization: Bearer <token>`

### GET `/api/events/my-events`
Liste des événements de l'organisateur connecté (ORGANIZER uniquement).

**Headers:** `Authorization: Bearer <token>`

---

## 🎟️ Réservations (Reservation Service)

### POST `/api/reservations`
Créer une réservation (USER ou ORGANIZER).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "eventId": 1,
  "quantity": 2
}
```

**Contraintes:**
- Maximum 4 tickets par utilisateur et par événement
- Les tickets doivent être disponibles

### GET `/api/reservations/my-reservations`
Liste des réservations de l'utilisateur connecté.

**Headers:** `Authorization: Bearer <token>`

### GET `/api/reservations/{id}`
Détails d'une réservation.

**Headers:** `Authorization: Bearer <token>`

### DELETE `/api/reservations/{id}`
Annuler une réservation (propriétaire uniquement).

**Headers:** `Authorization: Bearer <token>`

### GET `/api/reservations/event/{eventId}`
Liste des réservations d'un événement (ORGANIZER uniquement).

**Headers:** `Authorization: Bearer <token>`

---

## 💳 Paiements (Payment Service)

### POST `/api/payments`
Effectuer un paiement (USER ou ORGANIZER).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "reservationId": 1
}
```

**Note:** Simulation avec 90% de taux de succès.

### GET `/api/payments/my-payments`
Liste des paiements de l'utilisateur connecté.

**Headers:** `Authorization: Bearer <token>`

### GET `/api/payments/{id}`
Détails d'un paiement.

**Headers:** `Authorization: Bearer <token>`

### GET `/api/payments/reservation/{reservationId}`
Paiement associé à une réservation.

**Headers:** `Authorization: Bearer <token>`

---

## 📧 Notifications (Notification Service)

### POST `/api/notifications/send`
Envoyer une notification (appelé par d'autres services).

**Body:**
```json
{
  "userId": 1,
  "type": "PAYMENT_CONFIRMATION",
  "subject": "Payment Confirmed",
  "message": "Your payment has been confirmed."
}
```

---

## 🔒 Sécurité

Tous les endpoints (sauf ceux marqués "public") nécessitent un token JWT dans le header :

```
Authorization: Bearer <token>
```

Le token est obtenu via `/api/auth/login` ou `/api/auth/register`.

## ⚠️ Codes d'Erreur

- `200 OK` : Succès
- `201 Created` : Ressource créée
- `400 Bad Request` : Requête invalide
- `401 Unauthorized` : Token manquant ou invalide
- `403 Forbidden` : Accès refusé (pas les permissions)
- `404 Not Found` : Ressource introuvable
- `500 Internal Server Error` : Erreur serveur
