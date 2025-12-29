# ⚡ Démarrage Rapide - Backend

## 🚀 Commande Complète (PowerShell)

**Copiez-collez cette commande dans PowerShell :**

```powershell
cd C:\Users\Hp\Downloads\JEE1; Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force; .\start-backend.ps1
```

Cette commande :
1. Se place dans le dossier du projet
2. Active l'exécution de scripts pour cette session
3. Démarre tous les services backend

## 📝 Alternative : Utiliser CMD

Si vous préférez éviter PowerShell, utilisez **CMD (Invite de commandes)** :

```cmd
cd C:\Users\Hp\Downloads\JEE1
start-backend.bat
```

Dans CMD, les scripts `.bat` fonctionnent sans problème.

## 🔧 Activer l'ExecutionPolicy de manière permanente (Optionnel)

Si vous voulez pouvoir exécuter les scripts PowerShell sans cette commande à chaque fois :

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

> **Note :** Cela nécessite d'exécuter PowerShell en tant qu'administrateur la première fois.

## ✅ Vérification

Une fois les services démarrés (1-2 minutes) :

- **Eureka Dashboard** : http://localhost:8761
- **API Gateway** : http://localhost:8080
- **Frontend** : http://localhost:4200

## 🛑 Arrêter les Services

Fermez simplement les fenêtres de commande ouvertes pour chaque service.
