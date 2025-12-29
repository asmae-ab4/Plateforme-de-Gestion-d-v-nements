# 🎨 Guide Frontend Angular

## 📋 Vue d'ensemble

Le frontend Angular est une interface utilisateur moderne et responsive qui permet d'interagir avec tous les micro-services de la plateforme de gestion d'événements.

## 🚀 Installation et Démarrage

### Prérequis

- Node.js 18+ installé
- npm ou yarn installé

### Installation

```bash
cd frontend
npm install
```

### Démarrage

```bash
npm start
```

L'application sera accessible sur **http://localhost:4200**

## 🎯 Fonctionnalités

### 🔐 Authentification

- **Inscription** : Création de compte avec choix du rôle (USER ou ORGANIZER)
- **Connexion** : Authentification avec JWT
- **Gestion de session** : Token stocké dans localStorage
- **Déconnexion** : Nettoyage de la session

### 📅 Événements

#### Pour tous les utilisateurs
- ✅ **Liste des événements** : Affichage de tous les événements disponibles
- ✅ **Détails des événements** : Informations complètes (lieu, date, prix, tickets disponibles)

#### Pour les Organisateurs (ROLE_ORGANIZER)
- ✅ **Création d'événements** : Formulaire complet avec validation
- ✅ **Gestion de mes événements** : Liste, modification, suppression
- ✅ **Statistiques** : Vue d'ensemble de ses événements

### 🎟️ Réservations

- ✅ **Création de réservations** : Réservation de tickets (max 4 par événement)
- ✅ **Liste de mes réservations** : Historique complet
- ✅ **Annulation** : Annulation de réservations en attente
- ✅ **Paiement** : Paiement direct depuis la liste des réservations

### 💳 Paiements

- ✅ **Historique des paiements** : Tous les paiements effectués
- ✅ **Statut des paiements** : PENDING, PAID, FAILED
- ✅ **Détails** : Montant, date, transaction ID

### 📊 Dashboard

- ✅ **Statistiques** : Nombre d'événements, réservations, paiements
- ✅ **Accès rapide** : Liens vers les principales fonctionnalités
- ✅ **Informations utilisateur** : Rôle et nom d'utilisateur

## 🎨 Design

### Caractéristiques

- **Design moderne** : Interface élégante avec dégradés et animations
- **Responsive** : Adaptation automatique aux différentes tailles d'écran
- **Couleurs cohérentes** : Palette de couleurs professionnelle
- **Animations fluides** : Transitions et effets visuels agréables

### Palette de couleurs

- **Primary** : #6366f1 (Indigo)
- **Secondary** : #8b5cf6 (Violet)
- **Success** : #10b981 (Vert)
- **Danger** : #ef4444 (Rouge)
- **Warning** : #f59e0b (Orange)
- **Info** : #3b82f6 (Bleu)

## 🔧 Architecture Technique

### Structure des fichiers

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Composants Angular
│   │   │   ├── auth/            # Authentification
│   │   │   ├── events/          # Gestion des événements
│   │   │   ├── reservations/    # Réservations
│   │   │   ├── payments/        # Paiements
│   │   │   ├── dashboard/       # Tableau de bord
│   │   │   └── navbar/          # Navigation
│   │   ├── services/           # Services pour les APIs
│   │   │   ├── auth.service.ts
│   │   │   ├── event.service.ts
│   │   │   ├── reservation.service.ts
│   │   │   └── payment.service.ts
│   │   ├── guards/              # Guards de route
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/        # Intercepteurs HTTP
│   │   │   └── auth.interceptor.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── styles.css               # Styles globaux
│   └── index.html
├── package.json
└── angular.json
```

### Services

#### AuthService
- Gestion de l'authentification
- Stockage du token JWT
- Gestion de l'utilisateur courant
- Vérification des rôles

#### EventService
- Récupération des événements
- Création/modification/suppression d'événements
- Gestion des événements de l'organisateur

#### ReservationService
- Création de réservations
- Liste des réservations
- Annulation de réservations

#### PaymentService
- Traitement des paiements
- Historique des paiements

### Guards

#### AuthGuard
- Protection des routes nécessitant une authentification
- Redirection vers la page de connexion si non authentifié

### Intercepteurs

#### AuthInterceptor
- Ajout automatique du token JWT dans les headers
- Interception de toutes les requêtes HTTP

## 🔐 Sécurité

### Gestion du JWT

- Token stocké dans `localStorage`
- Ajout automatique dans le header `Authorization: Bearer <token>`
- Validation côté serveur via l'API Gateway

### Protection des routes

- Routes publiques : `/login`, `/register`, `/events`
- Routes protégées : `/events/create`, `/my-events`, `/reservations`, `/payments`, `/dashboard`

## 📱 Responsive Design

### Breakpoints

- **Desktop** : > 768px
- **Tablet** : 768px - 1024px
- **Mobile** : < 768px

### Adaptations

- Navigation adaptative
- Grilles flexibles
- Formulaires optimisés pour mobile
- Cartes redimensionnables

## 🐛 Dépannage

### Erreur CORS

Si vous rencontrez des erreurs CORS, vérifiez que :
1. L'API Gateway est démarré
2. La configuration CORS dans `api-gateway/src/main/java/com/jee/gateway/config/CorsConfig.java` autorise `http://localhost:4200`

### Erreur de connexion à l'API

1. Vérifiez que tous les micro-services sont démarrés
2. Vérifiez que l'API Gateway est accessible sur `http://localhost:8080`
3. Vérifiez la console du navigateur pour les erreurs détaillées

### Token expiré

Si le token est expiré :
1. Déconnectez-vous
2. Reconnectez-vous pour obtenir un nouveau token

### Erreur 401 Unauthorized

- Vérifiez que vous êtes connecté
- Vérifiez que le token est valide
- Vérifiez que vous avez les permissions nécessaires (rôle)

## 📝 Notes

- Les dates sont formatées en français (format `dd MMMM yyyy, HH:mm`)
- Les montants sont affichés en euros (€)
- Les quantités de tickets sont limitées à 4 maximum par utilisateur et par événement
- Les organisateurs ne peuvent modifier que leurs propres événements

## 🔄 Workflow Utilisateur

### Client (USER)

1. **Inscription** → Création de compte
2. **Connexion** → Authentification
3. **Consultation** → Liste des événements
4. **Réservation** → Sélection d'un événement et réservation (max 4 tickets)
5. **Paiement** → Paiement de la réservation
6. **Suivi** → Consultation des réservations et paiements

### Organisateur (ORGANIZER)

1. **Inscription** → Création de compte avec rôle ORGANIZER
2. **Connexion** → Authentification
3. **Création** → Création d'événements
4. **Gestion** → Modification/suppression de ses événements
5. **Suivi** → Consultation des statistiques

## 🎓 Bonnes Pratiques

- Utilisation de TypeScript pour la sécurité des types
- Services réutilisables pour les appels API
- Guards pour la protection des routes
- Intercepteurs pour l'ajout automatique des tokens
- Gestion d'erreurs centralisée
- Design responsive et accessible

