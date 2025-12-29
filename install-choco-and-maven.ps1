# Script pour installer Chocolatey puis Maven
# Doit être exécuté en tant qu'administrateur

Write-Host "=== Installation de Chocolatey et Maven ===" -ForegroundColor Cyan
Write-Host ""

# Vérifier les droits administrateur
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERREUR: Ce script doit etre execute en tant qu'administrateur!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Pour executer en tant qu'administrateur:" -ForegroundColor Yellow
    Write-Host "1. Clic droit sur PowerShell" -ForegroundColor White
    Write-Host "2. Selectionnez 'Executer en tant qu'administrateur'" -ForegroundColor White
    Write-Host "3. Naviguez vers le dossier du projet" -ForegroundColor White
    Write-Host "4. Executez: .\install-choco-and-maven.ps1" -ForegroundColor White
    Write-Host ""
    pause
    exit
}

# Étape 1 : Installer Chocolatey
Write-Host "Etape 1: Installation de Chocolatey..." -ForegroundColor Green
Write-Host ""

try {
    Set-ExecutionPolicy Bypass -Scope Process -Force
    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
    iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
    
    Write-Host "Chocolatey installe avec succes!" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "Erreur lors de l'installation de Chocolatey: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Vous pouvez installer Maven manuellement. Voir INSTALL_MAVEN.md" -ForegroundColor Yellow
    pause
    exit
}

# Rafraîchir les variables d'environnement
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Étape 2 : Installer Maven
Write-Host "Etape 2: Installation de Maven via Chocolatey..." -ForegroundColor Green
Write-Host ""

try {
    choco install maven -y
    
    Write-Host ""
    Write-Host "Maven installe avec succes!" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "Erreur lors de l'installation de Maven: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Vous pouvez installer Maven manuellement. Voir INSTALL_MAVEN.md" -ForegroundColor Yellow
    pause
    exit
}

# Rafraîchir à nouveau les variables d'environnement
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Vérification
Write-Host "Verification de l'installation..." -ForegroundColor Cyan
Write-Host ""

$mavenInstalled = Get-Command mvn -ErrorAction SilentlyContinue

if ($mavenInstalled) {
    Write-Host "SUCCES! Maven est installe." -ForegroundColor Green
    Write-Host ""
    Write-Host "Version de Maven:" -ForegroundColor Cyan
    mvn -version
    Write-Host ""
    Write-Host "IMPORTANT:" -ForegroundColor Yellow
    Write-Host "1. Fermez TOUTES les fenetres de commande ouvertes" -ForegroundColor White
    Write-Host "2. Ouvrez un NOUVEAU PowerShell ou CMD" -ForegroundColor White
    Write-Host "3. Naviguez vers le dossier du projet" -ForegroundColor White
    Write-Host "4. Executez: start-backend.bat" -ForegroundColor White
} else {
    Write-Host "Maven n'est pas encore dans le PATH." -ForegroundColor Yellow
    Write-Host "Fermez et rouvrez votre terminal, puis executez: mvn -version" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

