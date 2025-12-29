# ⚡ Démarrage Rapide - Guide de Dépannage

## ❌ Problème : Maven n'est pas installé

Si vous voyez l'erreur : `'mvn' n'est pas reconnu...`

### Solution 1 : Installation Rapide avec Chocolatey (Recommandé)

1. **Installer Chocolatey** (si pas déjà installé) :
   ```powershell
   Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
   ```

2. **Installer Maven** :
   ```powershell
   choco install maven -y
   ```

3. **Fermer et rouvrir** votre terminal

4. **Vérifier** :
   ```powershell
   mvn -version
   ```

5. **Redémarrer le projet** :
   ```powershell
   start-backend.bat
   ```

### Solution 2 : Installation Manuelle

Voir le fichier [INSTALL_MAVEN.md](INSTALL_MAVEN.md) pour les instructions détaillées.

### Solution 3 : Utiliser un IDE

- **IntelliJ IDEA** : Ouvrir le projet, Maven est intégré
- **Eclipse** : Installer le plugin Maven
- **VS Code** : Installer l'extension Java Extension Pack

## ✅ Vérification des Prérequis

Avant de démarrer, vérifiez que vous avez :

- [x] **Java 17+** : `java -version` ✅ (Déjà installé)
- [ ] **Maven 3.8+** : `mvn -version` ❌ (À installer)
- [ ] **MySQL 8.0+** : Vérifiez que MySQL est démarré
- [ ] **Node.js 18+** : `node -version` (Pour le frontend)

## 🚀 Après l'Installation de Maven

1. **Fermez toutes les fenêtres de commande**
2. **Ouvrez un nouveau terminal**
3. **Exécutez** :
   ```powershell
   cd C:\Users\Hp\Downloads\JEE1
   start-backend.bat
   ```

4. **Dans un autre terminal** :
   ```powershell
   cd C:\Users\Hp\Downloads\JEE1\frontend
   npm start
   ```

## 📝 Ordre de Démarrage

Les services doivent démarrer dans cet ordre :

1. ✅ Eureka Server (port 8761)
2. ✅ Config Server (port 8888)
3. ✅ User Service (port 8081)
4. ✅ Event Service (port 8082)
5. ✅ Reservation Service (port 8083)
6. ✅ Payment Service (port 8084)
7. ✅ Notification Service (port 8085)
8. ✅ API Gateway (port 8080)

**Le script `start-all.bat` gère automatiquement cet ordre.**

## 🔍 Vérification

Une fois tous les services démarrés :

1. **Eureka Dashboard** : http://localhost:8761
   - Tous les services doivent apparaître

2. **Frontend** : http://localhost:4200
   - L'application Angular doit être accessible

3. **API Gateway** : http://localhost:8080/api/events/public/all
   - Doit retourner une liste d'événements (peut être vide)

## 🆘 Besoin d'Aide ?

- Voir [INSTALL_MAVEN.md](INSTALL_MAVEN.md) pour l'installation de Maven
- Voir [START_GUIDE.md](START_GUIDE.md) pour le guide complet
- Voir [README.md](README.md) pour la documentation principale

