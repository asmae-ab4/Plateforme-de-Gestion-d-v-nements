# 🏗️ Architecture du Projet - Plateforme de Gestion d'Événements

## 📐 Vue d'ensemble

Cette plateforme utilise une **architecture micro-services** basée sur **Spring Boot** et **Spring Cloud**, sans rôle administrateur central.

## 📁 Organisation du Projet

Tous les composants backend sont regroupés dans le dossier `backend/` pour faciliter l'organisation, la maintenance et le déploiement :

- **Micro-services** : Tous dans `backend/`
- **Frontend Angular** : Dans `frontend/`
- **Documentation** : À la racine du projet

Voir [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) pour plus de détails sur la structure complète.

## 🎯 Principes Architecturaux

### 1. **Séparation des responsabilités**
Chaque micro-service a une responsabilité unique et bien définie.

### 2. **Isolation des données**
Chaque service possède sa propre base de données MySQL, garantissant l'indépendance et la scalabilité.

### 3. **Communication inter-services**
- **Feign Client** : Communication synchrone REST
- **Eureka** : Découverte de services
- **API Gateway** : Point d'entrée unique

### 4. **Sécurité**
- **JWT** : Authentification et autorisation
- **Spring Security** : Protection des endpoints
- **Contrôle d'ownership** : Les organisateurs ne peuvent modifier que leurs propres ressources

## 🔄 Flux de Données

### Inscription / Connexion
```
Client → API Gateway → User Service → Base de données (jee_user)
```

### Création d'événement
```
Organisateur → API Gateway → Event Service → Base de données (jee_event)
```

### Réservation
```
Client → API Gateway → Reservation Service → Event Service (vérification) → Base de données (jee_reservation)
```

### Paiement
```
Client → API Gateway → Payment Service → Reservation Service (confirmation) → Notification Service (email) → Base de données (jee_payment)
```

## 🔐 Rôles et Permissions

### ROLE_USER (Client)
- ✅ Consulter les événements
- ✅ Réserver des tickets (max 4 par événement)
- ✅ Effectuer des paiements
- ✅ Consulter ses réservations
- ❌ Créer/modifier des événements

### ROLE_ORGANIZER (Organisateur)
- ✅ Toutes les permissions de USER
- ✅ Créer des événements
- ✅ Modifier/supprimer ses propres événements
- ✅ Consulter les réservations de ses événements
- ❌ Modifier les événements d'autres organisateurs

## 📊 Diagramme de Déploiement

```
┌─────────────────┐
│   API Gateway   │ (Port 8080)
│  (JWT Filter)   │
└────────┬────────┘
         │
    ┌────┴────┐
    │ Eureka  │ (Port 8761)
    │ Server  │
    └────┬────┘
         │
    ┌────┴─────────────────────────────────────┐
    │                                           │
┌───▼────┐  ┌──────────┐  ┌──────────────┐  ┌──────────────┐
│ User   │  │ Event    │  │ Reservation  │  │ Payment      │
│ Service│  │ Service  │  │ Service      │  │ Service      │
│ :8081  │  │ :8082    │  │ :8083        │  │ :8084        │
└───┬────┘  └────┬──────┘  └──────┬───────┘  └──────┬───────┘
    │           │                │                  │
┌───▼────┐  ┌───▼────┐      ┌────▼────┐      ┌─────▼────┐
│jee_user│  │jee_event│      │jee_reserv│      │jee_payment│
└────────┘  └─────────┘      └─────────┘      └──────────┘
```

## 🔧 Technologies Utilisées

- **Spring Boot 3.2.0** : Framework principal
- **Spring Cloud 2023.0.0** : Micro-services
- **Spring Security** : Sécurité
- **JWT (jjwt 0.12.3)** : Tokens d'authentification
- **Hibernate/JPA** : ORM
- **MySQL** : Base de données
- **Eureka** : Service Discovery
- **Spring Cloud Gateway** : API Gateway
- **Feign Client** : Communication inter-services
- **Spring Mail** : Notifications email

## 📝 Règles Métier

1. **Limite de réservation** : Maximum 4 tickets par utilisateur et par événement
2. **Propriété des événements** : Seul l'organisateur propriétaire peut modifier/supprimer
3. **Validation des paiements** : Simulation avec 90% de taux de succès
4. **Isolation des données** : Chaque service gère uniquement ses propres données

## 🚀 Points d'Amélioration Futurs

1. **Resilience4j** : Ajouter la tolérance aux pannes (circuit breaker, retry)
2. **Distributed Tracing** : Zipkin ou Sleuth pour le suivi des requêtes
3. **API Documentation** : Swagger/OpenAPI pour chaque service
4. **Tests** : Tests unitaires et d'intégration complets
5. **Monitoring** : Prometheus + Grafana
6. **Logging** : ELK Stack (Elasticsearch, Logstash, Kibana)
7. **Cache** : Redis pour améliorer les performances
8. **Message Queue** : RabbitMQ ou Kafka pour communication asynchrone
