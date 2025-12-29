# 🔧 Backend - Micro-services

## 📋 Description

Ce dossier contient tous les micro-services de la plateforme de gestion d'événements.

## 🏗️ Structure

```
backend/
├── eureka-server/          # Service de découverte (port 8761)
├── config-server/          # Configuration centralisée (port 8888)
├── api-gateway/            # Point d'entrée unique (port 8080)
├── user-service/           # Gestion des utilisateurs (port 8081)
├── event-service/          # Gestion des événements (port 8082)
├── reservation-service/    # Gestion des réservations (port 8083)
├── payment-service/        # Gestion des paiements (port 8084)
├── notification-service/   # Envoi d'emails (port 8085)
├── pom.xml                 # POM parent Maven
├── start-all.bat           # Script de démarrage Windows
└── DATABASE_SETUP.sql      # Script SQL de configuration
```

## 🚀 Démarrage

### Option 1 : Script automatique (Recommandé)

```bash
start-all.bat
```

### Option 2 : Démarrage manuel

Démarrer chaque service dans l'ordre suivant :

1. **Eureka Server** (port 8761)
2. **Config Server** (port 8888)
3. **User Service** (port 8081)
4. **Event Service** (port 8082)
5. **Reservation Service** (port 8083)
6. **Payment Service** (port 8084)
7. **Notification Service** (port 8085)
8. **API Gateway** (port 8080)

### Exemple

```bash
cd eureka-server
mvn spring-boot:run
```

## 📦 Build Maven

Pour compiler tous les services :

```bash
mvn clean install
```

## 🔧 Configuration

### Base de données

Chaque service utilise sa propre base de données MySQL :
- `jee_user` - User Service
- `jee_event` - Event Service
- `jee_reservation` - Reservation Service
- `jee_payment` - Payment Service
- `jee_notification` - Notification Service

Les tables sont créées automatiquement par Hibernate (`ddl-auto: update`).

### Configuration MySQL

Par défaut, la configuration utilise :
- Username: `root`
- Password: (vide)

Modifier les fichiers `application.yml` de chaque service si nécessaire.

## 📝 Documentation

- [README.md](../README.md) - Documentation principale
- [START_GUIDE.md](../START_GUIDE.md) - Guide de démarrage
- [ARCHITECTURE.md](../ARCHITECTURE.md) - Architecture détaillée
- [API_ENDPOINTS.md](../API_ENDPOINTS.md) - Documentation des APIs
