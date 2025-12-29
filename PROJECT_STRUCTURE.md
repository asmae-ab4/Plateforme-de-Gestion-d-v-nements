# 📁 Structure du Projet

## Vue d'ensemble

Le projet est organisé en deux parties principales : **backend** (micro-services) et **frontend** (Angular).

```
JEE1/
├── backend/                    # Tous les composants backend
│   ├── eureka-server/          # Service de découverte
│   ├── config-server/          # Configuration centralisée
│   ├── api-gateway/            # Point d'entrée unique
│   ├── user-service/           # Gestion des utilisateurs
│   ├── event-service/          # Gestion des événements
│   ├── reservation-service/    # Gestion des réservations
│   ├── payment-service/        # Gestion des paiements
│   ├── notification-service/   # Envoi d'emails
│   ├── pom.xml                 # POM parent Maven
│   ├── start-all.bat           # Script de démarrage Windows
│   └── DATABASE_SETUP.sql      # Script SQL de configuration
│
├── frontend/                   # Application Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/     # Composants Angular
│   │   │   ├── services/       # Services pour les APIs
│   │   │   ├── guards/         # Guards de route
│   │   │   └── interceptors/   # Intercepteurs HTTP
│   │   ├── styles.css          # Styles globaux
│   │   └── index.html
│   ├── package.json
│   ├── angular.json
│   └── tsconfig.json
│
├── start-backend.bat           # Script de démarrage depuis la racine
├── README.md                    # Documentation principale
├── START_GUIDE.md              # Guide de démarrage
├── ARCHITECTURE.md              # Documentation architecture
├── API_ENDPOINTS.md             # Documentation des APIs
├── FRONTEND_GUIDE.md            # Guide du frontend
└── PROJECT_SUMMARY.md          # Résumé du projet
```

## 📦 Backend (`backend/`)

Tous les micro-services Spring Boot sont regroupés dans le dossier `backend/` pour faciliter :
- ✅ L'organisation du code
- ✅ La maintenance
- ✅ Le déploiement
- ✅ La gestion des dépendances Maven

### Structure d'un micro-service

Chaque micro-service suit la structure standard Spring Boot :

```
service-name/
├── pom.xml                     # Dépendances Maven
├── src/
│   └── main/
│       ├── java/
│       │   └── com/jee/
│       │       └── service/
│       │           ├── ServiceApplication.java
│       │           ├── controller/     # Contrôleurs REST
│       │           ├── service/       # Logique métier
│       │           ├── repository/   # Accès aux données
│       │           ├── entity/        # Entités JPA
│       │           ├── dto/           # Data Transfer Objects
│       │           ├── config/        # Configurations
│       │           └── feign/         # Clients Feign (si nécessaire)
│       └── resources/
│           └── application.yml        # Configuration
```

### POM Parent

Le fichier `backend/pom.xml` est le POM parent Maven qui :
- Définit les versions communes (Spring Boot, Spring Cloud)
- Gère les dépendances partagées
- Liste tous les modules (micro-services)

## 🎨 Frontend (`frontend/`)

L'application Angular est dans le dossier `frontend/` avec :
- Composants standalone
- Services pour communiquer avec les APIs
- Guards pour protéger les routes
- Intercepteurs pour ajouter le JWT automatiquement

## 🚀 Démarrage

### Backend

Depuis la racine :
```bash
start-backend.bat
```

Depuis le dossier backend :
```bash
cd backend
start-all.bat
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## 📝 Avantages de cette Structure

1. **Séparation claire** : Backend et frontend sont complètement séparés
2. **Organisation** : Tous les micro-services sont regroupés
3. **Maintenance** : Plus facile de trouver et modifier les fichiers
4. **Déploiement** : Possibilité de déployer backend et frontend indépendamment
5. **Scalabilité** : Facile d'ajouter de nouveaux micro-services dans `backend/`

