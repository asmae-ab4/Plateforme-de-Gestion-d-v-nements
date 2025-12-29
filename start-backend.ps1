# Script PowerShell pour démarrer tous les services backend
# Utilisez ce script dans PowerShell au lieu des .bat

Write-Host "=== Démarrage des Micro-services ===" -ForegroundColor Cyan
Write-Host ""

# Configuration Maven
$mavenPath = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin"
if (Test-Path "$mavenPath\mvn.cmd") {
    $env:PATH = "$mavenPath;$env:PATH"
    Write-Host "Maven configuré: $mavenPath" -ForegroundColor Green
} else {
    Write-Host "ERREUR: Maven non trouvé dans $mavenPath" -ForegroundColor Red
    Write-Host "Exécutez d'abord: .\download-maven-portable.ps1" -ForegroundColor Yellow
    exit 1
}

$basePath = "$PSScriptRoot\backend"

# Liste des services dans l'ordre de démarrage
$services = @(
    @{Name="Eureka Server"; Dir="eureka-server"; Port=8761},
    @{Name="Config Server"; Dir="config-server"; Port=8888},
    @{Name="User Service"; Dir="user-service"; Port=8081},
    @{Name="Event Service"; Dir="event-service"; Port=8082},
    @{Name="Reservation Service"; Dir="reservation-service"; Port=8083},
    @{Name="Payment Service"; Dir="payment-service"; Port=8084},
    @{Name="Notification Service"; Dir="notification-service"; Port=8085},
    @{Name="API Gateway"; Dir="api-gateway"; Port=8080}
)

Write-Host "Démarrage des services dans l'ordre..." -ForegroundColor Yellow
Write-Host ""

foreach ($service in $services) {
    $servicePath = Join-Path $basePath $service.Dir
    
    if (-not (Test-Path $servicePath)) {
        Write-Host "ERREUR: Dossier non trouvé: $servicePath" -ForegroundColor Red
        continue
    }
    
    Write-Host "Démarrage de $($service.Name) (port $($service.Port))..." -ForegroundColor Cyan
    
    # Créer une commande pour démarrer le service
    $command = "cd '$servicePath'; `$env:PATH = '$mavenPath;' + `$env:PATH; mvn spring-boot:run"
    
    # Démarrer dans une nouvelle fenêtre PowerShell
    Start-Process powershell -ArgumentList "-NoExit", "-Command", $command
    
    # Attendre avant de démarrer le service suivant
    if ($service.Name -ne "API Gateway") {
        Start-Sleep -Seconds 10
    } else {
        Start-Sleep -Seconds 5
    }
}

Write-Host ""
Write-Host "=== Tous les services sont en cours de démarrage ===" -ForegroundColor Green
Write-Host ""
Write-Host "Vérification:" -ForegroundColor Cyan
Write-Host "  - Eureka Dashboard: http://localhost:8761" -ForegroundColor White
Write-Host "  - API Gateway: http://localhost:8080" -ForegroundColor White
Write-Host ""
Write-Host "Les services peuvent prendre 1-2 minutes pour démarrer complètement." -ForegroundColor Yellow
Write-Host "Surveillez les fenêtres de commande pour voir les logs." -ForegroundColor Gray

