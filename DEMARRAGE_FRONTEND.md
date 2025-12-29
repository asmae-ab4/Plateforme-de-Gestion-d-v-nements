# 🎨 Commandes pour Démarrer le Frontend

## 🚀 Démarrage Rapide

### ⚠️ Important : Problème PowerShell ExecutionPolicy

Si vous obtenez l'erreur `l'exécution de scripts est désactivée`, utilisez une des solutions ci-dessous.

### Option 1 : Utiliser npm.cmd (Recommandé)

```powershell
cd C:\Users\Hp\Downloads\JEE1\frontend
npm.cmd install    # Première fois seulement
npm.cmd start
```

### Option 2 : Utiliser le script batch

Double-cliquez sur `frontend\start-frontend.bat` ou :

```cmd
cd C:\Users\Hp\Downloads\JEE1\frontend
start-frontend.bat
```

### Option 3 : Activer l'exécution de scripts (Session courante)

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force
cd C:\Users\Hp\Downloads\JEE1\frontend
npm install
npm start
```

### Option 4 : Utiliser CMD au lieu de PowerShell

Ouvrez **CMD** (pas PowerShell) et exécutez :

```cmd
cd C:\Users\Hp\Downloads\JEE1\frontend
npm install
npm start
```

## 📝 Détails

### Installation des Dépendances (Première Fois)

Si c'est la première fois ou si vous avez supprimé `node_modules` :

```powershell
cd C:\Users\Hp\Downloads\JEE1\frontend
npm install
```

Cela installera toutes les dépendances Angular (peut prendre quelques minutes).

### Démarrage du Serveur de Développement

```powershell
cd C:\Users\Hp\Downloads\JEE1\frontend
npm start
```

Le serveur Angular démarrera et sera accessible sur : **http://localhost:4200**

## ✅ Vérification

Une fois démarré, vous devriez voir :
- Le serveur compile l'application
- Message : "Application bundle generation complete"
- L'application est accessible sur http://localhost:4200

## 🔧 Commandes Utiles

### Arrêter le Serveur
Appuyez sur `Ctrl+C` dans le terminal où le serveur tourne.

### Recompiler
Le serveur recompile automatiquement à chaque modification de fichier.

### Build de Production
```powershell
cd C:\Users\Hp\Downloads\JEE1\frontend
npm run build
```

## 📋 Prérequis

- **Node.js 18+** installé
- **npm** installé (vient avec Node.js)

Vérifier l'installation :
```powershell
node -version
npm -version
```

## 🎯 Accès

Une fois démarré, ouvrez votre navigateur sur :
- **http://localhost:4200**
