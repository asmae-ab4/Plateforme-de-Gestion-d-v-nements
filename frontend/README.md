# Frontend Angular - Event Platform

## 📋 Description

Interface utilisateur moderne et responsive développée avec Angular pour interagir avec la plateforme de gestion d'événements.

## 🚀 Installation

### Prérequis

- Node.js 18+ installé
- npm ou yarn

### Installation des dépendances

```bash
cd frontend
npm install
```

## ▶️ Démarrage

### Mode développement

```bash
npm start
```

L'application sera accessible sur http://localhost:4200

### Build de production

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/event-platform`

## 🎨 Fonctionnalités

### Authentification
- ✅ Inscription (USER ou ORGANIZER)
- ✅ Connexion
- ✅ Gestion de session avec JWT

### Événements
- ✅ Liste de tous les événements (public)
- ✅ Création d'événements (ORGANIZER)
- ✅ Gestion de ses événements (ORGANIZER)
- ✅ Affichage des détails

### Réservations
- ✅ Création de réservations (max 4 tickets)
- ✅ Liste de ses réservations
- ✅ Annulation de réservations
- ✅ Paiement des réservations

### Paiements
- ✅ Historique des paiements
- ✅ Statut des paiements (PENDING, PAID, FAILED)

### Dashboard
- ✅ Vue d'ensemble des statistiques
- ✅ Accès rapide aux fonctionnalités

## 🔧 Configuration

L'URL de l'API est configurée dans les services :
- `http://localhost:8080/api` (API Gateway)

Pour modifier l'URL, éditez les fichiers dans `src/app/services/`

## 📱 Responsive Design

L'interface est entièrement responsive et s'adapte aux différentes tailles d'écran :
- Desktop (> 768px)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🎨 Design

- Design moderne avec dégradés
- Animations fluides
- Interface intuitive
- Couleurs cohérentes et accessibles

## 🔐 Sécurité

- JWT stocké dans localStorage
- Intercepteur HTTP pour ajouter automatiquement le token
- Guards pour protéger les routes
- Gestion des erreurs d'authentification

## 📝 Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/      # Composants Angular
│   │   ├── services/        # Services pour les APIs
│   │   ├── guards/          # Guards de route
│   │   ├── interceptors/    # Intercepteurs HTTP
│   │   └── app.routes.ts    # Configuration des routes
│   ├── styles.css           # Styles globaux
│   └── index.html
├── package.json
└── angular.json
```

## 🐛 Dépannage

### Erreur CORS
Assurez-vous que l'API Gateway autorise les requêtes depuis `http://localhost:4200`

### Erreur de connexion à l'API
Vérifiez que tous les micro-services sont démarrés et que l'API Gateway est accessible sur le port 8080

### Token expiré
Déconnectez-vous et reconnectez-vous pour obtenir un nouveau token

