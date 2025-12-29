# Script pour redémarrer l'API Gateway
Write-Host "🔄 Redémarrage de l'API Gateway..." -ForegroundColor Cyan

$apiGatewayPath = Join-Path $PSScriptRoot "api-gateway"
Set-Location $apiGatewayPath

# Configurer Maven
$mavenPath = "$env:USERPROFILE\maven\apache-maven-3.9.9\bin"
if (Test-Path "$mavenPath\mvn.cmd") {
    $env:PATH = "$mavenPath;$env:PATH"
} else {
    Write-Host "❌ Maven non trouvé. Exécutez d'abord download-maven-portable.ps1" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Démarrage de l'API Gateway sur le port 8080..." -ForegroundColor Green
Write-Host "   Attendez le message 'Started ApiGatewayApplication'" -ForegroundColor Yellow
Write-Host ""

mvn spring-boot:run
