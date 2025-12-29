# Script pour démarrer le frontend Angular
# Contourne le problème d'exécution de scripts PowerShell

Write-Host "🚀 Démarrage du Frontend Angular..." -ForegroundColor Cyan

# Aller dans le dossier frontend
$frontendPath = Join-Path $PSScriptRoot "frontend"
if (-not (Test-Path $frontendPath)) {
    Write-Host "❌ Erreur: Le dossier frontend n'existe pas à $frontendPath" -ForegroundColor Red
    exit 1
}

Set-Location $frontendPath

# Vérifier si node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
    npm.cmd install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Erreur lors de l'installation des dépendances" -ForegroundColor Red
        exit 1
    }
}

# Démarrer le serveur
Write-Host "✅ Démarrage du serveur Angular sur http://localhost:4200" -ForegroundColor Green
npm.cmd start

