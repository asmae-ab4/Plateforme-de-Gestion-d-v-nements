# 🚀 Commandes pour Démarrer le Backend

## Option 1 : Script Automatique (Recommandé)

### Depuis la racine du projet :

**PowerShell :**
```powershell
cd C:\Users\Hp\Downloads\JEE1
.\start-backend.bat
```

**CMD (Invite de commandes) :**
```cmd
cd C:\Users\Hp\Downloads\JEE1
start-backend.bat
```

### Depuis le dossier backend :

**PowerShell :**
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend
.\start-all.bat
```

**CMD (Invite de commandes) :**
```cmd
cd C:\Users\Hp\Downloads\JEE1\backend
start-all.bat
```

> **Note importante :** Dans PowerShell, vous devez utiliser `.\` avant le nom du script (ex: `.\start-backend.bat`). Dans CMD, vous pouvez l'exécuter directement.

## Option 2 : Démarrage Manuel (Service par Service)

### Terminal 1 - Eureka Server
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\eureka-server
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 2 - Config Server
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\config-server
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 3 - User Service
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\user-service
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 4 - Event Service
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\event-service
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 5 - Reservation Service
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\reservation-service
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 6 - Payment Service
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\payment-service
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 7 - Notification Service
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\notification-service
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

### Terminal 8 - API Gateway
```powershell
cd C:\Users\Hp\Downloads\JEE1\backend\api-gateway
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"
mvn spring-boot:run
```

## Option 3 : Script PowerShell (Tous les Services)

Créez un fichier `start-backend.ps1` :

```powershell
# Configuration Maven
$env:PATH = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin;$env:PATH"

# Démarrer tous les services
$services = @(
    "eureka-server",
    "config-server",
    "user-service",
    "event-service",
    "reservation-service",
    "payment-service",
    "notification-service",
    "api-gateway"
)

$basePath = "C:\Users\Hp\Downloads\JEE1\backend"

foreach ($service in $services) {
    Write-Host "Démarrage de $service..." -ForegroundColor Cyan
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$basePath\$service'; `$env:PATH = '$env:USERPROFILE\maven\apache-maven-3.9.9\bin;' + `$env:PATH; mvn spring-boot:run"
    Start-Sleep -Seconds 10
}

Write-Host "Tous les services sont en cours de démarrage!" -ForegroundColor Green
```

Puis exécutez :
```powershell
cd C:\Users\Hp\Downloads\JEE1
.\start-backend.ps1
```

## ⚡ Commande Rapide (Une Ligne)

### PowerShell :
```powershell
cd C:\Users\Hp\Downloads\JEE1; .\start-backend.bat
```

### CMD :
```cmd
cd C:\Users\Hp\Downloads\JEE1 && start-backend.bat
```

## ⚠️ Important : Différence PowerShell vs CMD

**PowerShell** nécessite le préfixe `.\` pour exécuter des scripts locaux :
- ✅ `.\start-backend.bat` (correct)
- ❌ `start-backend.bat` (ne fonctionne pas)

**CMD** peut exécuter directement :
- ✅ `start-backend.bat` (fonctionne)

## 📝 Notes Importantes

1. **Ordre de démarrage** : Les scripts gèrent automatiquement l'ordre correct
2. **Maven** : Les scripts ajoutent automatiquement Maven au PATH
3. **Première fois** : La compilation peut prendre 2-3 minutes (téléchargement des dépendances)
4. **Ports** : Assurez-vous que les ports 8080-8085, 8761, 8888 sont libres

## 🔍 Vérification

Une fois démarrés, vérifiez :

```powershell
# Vérifier Eureka
Start-Process "http://localhost:8761"

# Vérifier API Gateway
Start-Process "http://localhost:8080"
```

## 🛑 Arrêter les Services

Fermez simplement les fenêtres de commande de chaque service, ou utilisez `Ctrl+C` dans chaque terminal.
