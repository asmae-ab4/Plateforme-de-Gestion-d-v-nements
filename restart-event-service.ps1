# Script pour redémarrer le service Event Service
Write-Host "🔄 Redémarrage du Event Service..." -ForegroundColor Cyan

$eventServicePath = Join-Path $PSScriptRoot "backend\event-service"
Set-Location $eventServicePath

# Configurer Maven
$mavenPath = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin"
if (Test-Path "$mavenPath\mvn.cmd") {
    $env:PATH = "$mavenPath;$env:PATH"
} else {
    Write-Host "❌ Maven non trouvé. Exécutez d'abord download-maven-portable.ps1" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Démarrage du Event Service sur le port 8082..." -ForegroundColor Green
Write-Host "   Attendez le message 'Started EventServiceApplication'" -ForegroundColor Yellow
Write-Host ""

mvn spring-boot:run

