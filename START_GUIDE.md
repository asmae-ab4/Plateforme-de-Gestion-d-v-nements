# 🚀 Guide de Démarrage Rapide

## 📋 Prérequis

1. **Java 17+** installé
2. **Maven 3.8+** installé
3. **MySQL 8.0+** installé et démarré
4. **Node.js 18+** et **npm** installés (pour le frontend Angular)
5. **Ports disponibles** : 8080, 8081, 8082, 8083, 8084, 8085, 8761, 8888, 4200

## 🔧 Configuration Initiale

### 1. Configuration MySQL

Exécuter le script SQL pour créer les bases de données :

```bash
mysql -u root -p < backend/DATABASE_SETUP.sql
```

Ou manuellement dans MySQL :

```sql
CREATE DATABASE IF NOT EXISTS jee_user;
CREATE DATABASE IF NOT EXISTS jee_event;
CREATE DATABASE IF NOT EXISTS jee_reservation;
CREATE DATABASE IF NOT EXISTS jee_payment;
CREATE DATABASE IF NOT EXISTS jee_notification;
```

### 2. Structure du Projet

Tous les composants backend sont regroupés dans le dossier `backend/` :
- Micro-services (eureka-server, config-server, api-gateway, etc.)
- POM parent Maven
- Scripts de démarrage
- Script SQL de configuration

### 3. Configuration des Services

Vérifier les fichiers `application.yml` de chaque service dans `backend/` et ajuster :
- **Username/password MySQL** si nécessaire
- **Ports** si des conflits existent
- **Configuration email** dans `backend/notification-service` (Mailtrap, Gmail, etc.)

## ▶️ Ordre de Démarrage

**Important** : Démarrer les services dans cet ordre précis :

### Option 1 : Démarrage Automatique (Recommandé)

**Windows :**
```bash
# Depuis la racine du projet
start-backend.bat

# Ou depuis le dossier backend
cd backend
start-all.bat
```

### Option 2 : Démarrage Manuel

**Terminal 1 - Eureka Server**
```bash
cd backend/eureka-server
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8761)

**Terminal 2 - Config Server**
```bash
cd backend/config-server
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8888)

**Terminal 3 - User Service**
```bash
cd backend/user-service
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8081)

**Terminal 4 - Event Service**
```bash
cd backend/event-service
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8082)

**Terminal 5 - Reservation Service**
```bash
cd backend/reservation-service
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8083)

**Terminal 6 - Payment Service**
```bash
cd backend/payment-service
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8084)

**Terminal 7 - Notification Service**
```bash
cd backend/notification-service
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8085)

**Terminal 8 - API Gateway**
```bash
cd backend/api-gateway
mvn spring-boot:run
```
Attendre que le service soit démarré (port 8080)

## ✅ Vérification

### 1. Vérifier Eureka Dashboard
Ouvrir dans le navigateur : http://localhost:8761

Vous devriez voir tous les services enregistrés.

### 2. Tester l'API

#### Inscription d'un utilisateur
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "role": "USER"
  }'
```

#### Connexion
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

Copier le `token` de la réponse.

#### Créer un événement (en tant qu'organisateur)
```bash
curl -X POST http://localhost:8080/api/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <VOTRE_TOKEN>" \
  -d '{
    "title": "Concert Rock",
    "description": "Un super concert",
    "startDate": "2024-12-25T20:00:00",
    "endDate": "2024-12-25T23:00:00",
    "location": "Paris",
    "price": 50.00,
    "totalTickets": 100
  }'
```

## 🐛 Dépannage

### Problème : Service ne démarre pas
- Vérifier que MySQL est démarré
- Vérifier que les ports ne sont pas utilisés
- Vérifier les logs pour les erreurs

### Problème : Service ne s'enregistre pas dans Eureka
- Vérifier que Eureka Server est démarré
- Vérifier la configuration `eureka.client.service-url` dans `application.yml`

### Problème : Erreur de connexion à la base de données
- Vérifier que MySQL est démarré
- Vérifier le username/password dans `application.yml`
- Vérifier que les bases de données existent

### Problème : Erreur JWT
- Vérifier que le même secret JWT est utilisé partout
- Vérifier que le token est bien passé dans le header `Authorization: Bearer <token>`

## 📝 Notes

- Les tables sont créées automatiquement par Hibernate (`ddl-auto: update`)
- Le service de notification nécessite une configuration SMTP valide
- Pour la production, changer les secrets JWT et les mots de passe par défaut

## 🎨 Démarrage du Frontend Angular

### Installation des dépendances

```bash
cd frontend
npm install
```

### Démarrage

```bash
npm start
```

L'application Angular sera accessible sur **http://localhost:4200**

### Utilisation

1. **Inscription** : Créez un compte (USER ou ORGANIZER)
2. **Connexion** : Connectez-vous avec vos identifiants
3. **Événements** : Consultez la liste des événements
4. **Réservations** : Réservez des tickets (max 4 par événement)
5. **Paiements** : Payez vos réservations
6. **Dashboard** : Consultez vos statistiques

## 📁 Structure du Projet

```
JEE1/
├── backend/                    # Tous les micro-services
│   ├── eureka-server/
│   ├── config-server/
│   ├── api-gateway/
│   ├── user-service/
│   ├── event-service/
│   ├── reservation-service/
│   ├── payment-service/
│   ├── notification-service/
│   ├── pom.xml
│   ├── start-all.bat
│   └── DATABASE_SETUP.sql
├── frontend/                   # Application Angular
│   ├── src/
│   ├── package.json
│   └── angular.json
├── start-backend.bat          # Script de démarrage depuis la racine
└── README.md
```

## 🔄 Scripts de Démarrage

### Backend

Un script `start-all.bat` est disponible dans le dossier `backend/` pour démarrer tous les services automatiquement.

Depuis la racine du projet :
```bash
start-backend.bat
```

Depuis le dossier backend :
```bash
cd backend
start-all.bat
```

### Frontend

Pour le frontend, utilisez un terminal séparé :

```bash
cd frontend
npm install  # Première fois seulement
npm start
```

