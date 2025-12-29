# 🎫 Plateforme de Gestion d'Événements - Architecture Micro-services

## 📋 Description

Plateforme complète de gestion d'événements basée sur une **architecture micro-services** développée avec **Spring Boot (JEE)** et **Angular**.

### 🎯 Objectif

Permettre aux **clients** de réserver et payer des tickets pour des événements, et aux **organisateurs** de créer et gérer leurs propres événements, **sans supervision humaine centrale (Admin)**.

## 🏗️ Architecture

### Micro-services

1. **Eureka Server** - Découverte des services
2. **Config Server** - Configuration centralisée
3. **API Gateway** - Point d'entrée unique avec sécurité JWT
4. **User Service** - Gestion des utilisateurs et authentification
5. **Event Service** - Gestion des événements
6. **Reservation Service** - Gestion des réservations
7. **Payment Service** - Simulation des paiements
8. **Notification Service** - Envoi d'emails

### Rôles

- **ROLE_USER** (Client) : Consulte et réserve des tickets
- **ROLE_ORGANIZER** (Organisateur) : Crée et gère ses événements

⚠️ **Aucun rôle ADMIN n'existe dans le système**

## 🚀 Démarrage

### Prérequis

- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Node.js 18+ (pour Angular)

### Base de données

Créer une base de données MySQL nommée `jee` :

```sql
CREATE DATABASE jee;
```

Chaque micro-service utilise sa propre base de données :
- `jee_user`
- `jee_event`
- `jee_reservation`
- `jee_payment`
- `jee_notification`

### Ordre de démarrage

1. **Eureka Server** (port 8761)
2. **Config Server** (port 8888)
3. **User Service** (port 8081)
4. **Event Service** (port 8082)
5. **Reservation Service** (port 8083)
6. **Payment Service** (port 8084)
7. **Notification Service** (port 8085)
8. **API Gateway** (port 8080)

### Structure du Projet

```
JEE1/
├── backend/              # Tous les micro-services backend
│   ├── eureka-server/
│   ├── config-server/
│   ├── api-gateway/
│   ├── user-service/
│   ├── event-service/
│   ├── reservation-service/
│   ├── payment-service/
│   ├── notification-service/
│   ├── pom.xml           # POM parent Maven
│   ├── start-all.bat     # Script de démarrage
│   └── DATABASE_SETUP.sql
├── frontend/             # Application Angular
└── README.md
```

### Commandes

#### Démarrage rapide (Windows)

```bash
# Depuis la racine du projet
start-backend.bat

# Ou depuis le dossier backend
cd backend
start-all.bat
```

#### Démarrage manuel

```bash
# Depuis le dossier backend
cd backend
cd eureka-server && mvn spring-boot:run
cd ../config-server && mvn spring-boot:run
# ... etc
```

## 🔐 Sécurité

- **Spring Security + JWT**
- Autorisation basée sur les rôles (USER, ORGANIZER)
- Contrôle d'ownership pour les ressources
- Isolation stricte des données

## 📝 Règles métier

- Maximum **4 tickets par utilisateur et par événement**
- Les organisateurs ne peuvent modifier que leurs propres événements
- Validation automatique des paiements
- Notifications automatiques par email

## 🛠️ Technologies

- **Backend** : Spring Boot 3.2, Spring Cloud, Spring Security, JWT, Hibernate/JPA
- **Frontend** : Angular 17, TypeScript, RxJS
- **Database** : MySQL 8.0
- **Service Discovery** : Eureka
- **API Gateway** : Spring Cloud Gateway
- **Resilience** : Resilience4j

## 🎨 Frontend Angular

### Installation

```bash
cd frontend
npm install
```

### Démarrage

```bash
npm start
```

L'application sera accessible sur http://localhost:4200

### Fonctionnalités Frontend

- ✅ Interface moderne et responsive
- ✅ Authentification (Inscription/Connexion)
- ✅ Gestion des événements (liste, création, modification)
- ✅ Réservations de tickets
- ✅ Paiements
- ✅ Dashboard avec statistiques
- ✅ Gestion des rôles (USER/ORGANIZER)

Voir [frontend/README.md](frontend/README.md) pour plus de détails.

