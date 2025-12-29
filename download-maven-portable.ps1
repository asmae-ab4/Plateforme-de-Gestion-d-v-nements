# Script pour télécharger et configurer Maven de manière portable
# Ne nécessite PAS de droits administrateur

Write-Host "=== Installation Portable de Maven ===" -ForegroundColor Cyan
Write-Host ""

$mavenVersion = "3.9.9"
$mavenDir = "$env:USERPROFILE\maven"
$mavenZip = "$env:TEMP\apache-maven-$mavenVersion-bin.zip"
$mavenUrl = "https://dlcdn.apache.org/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"

# Créer le dossier Maven
if (-not (Test-Path $mavenDir)) {
    New-Item -ItemType Directory -Path $mavenDir -Force | Out-Null
    Write-Host "Dossier cree: $mavenDir" -ForegroundColor Green
}

# Vérifier si Maven est déjà installé
if (Test-Path "$mavenDir\apache-maven-$mavenVersion\bin\mvn.cmd") {
    Write-Host "Maven semble deja installe dans $mavenDir" -ForegroundColor Yellow
    $mvnPath = "$mavenDir\apache-maven-$mavenVersion\bin\mvn.cmd"
    if (Test-Path $mvnPath) {
        Write-Host "Maven trouve: $mvnPath" -ForegroundColor Green
        & $mvnPath -version
        Write-Host ""
        Write-Host "Pour utiliser Maven, ajoutez au PATH ou utilisez le chemin complet." -ForegroundColor Yellow
        Write-Host "Chemin: $mavenDir\apache-maven-$mavenVersion\bin" -ForegroundColor Cyan
        pause
        exit
    }
}

# Télécharger Maven
Write-Host "Telechargement de Maven $mavenVersion..." -ForegroundColor Cyan
Write-Host "URL: $mavenUrl" -ForegroundColor Gray
Write-Host ""

try {
    $ProgressPreference = 'SilentlyContinue'
    Invoke-WebRequest -Uri $mavenUrl -OutFile $mavenZip -UseBasicParsing
    Write-Host "Telechargement termine!" -ForegroundColor Green
} catch {
    Write-Host "Erreur lors du telechargement: $_" -ForegroundColor Red
    Write-Host "Tentative avec une autre URL..." -ForegroundColor Yellow
    
    # URL alternative
    $mavenUrlAlt = "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
    try {
        Invoke-WebRequest -Uri $mavenUrlAlt -OutFile $mavenZip -UseBasicParsing
        Write-Host "Telechargement reussi avec l'URL alternative!" -ForegroundColor Green
    } catch {
        Write-Host "Erreur: Impossible de telecharger Maven automatiquement." -ForegroundColor Red
        Write-Host "Veuillez telecharger manuellement depuis: https://maven.apache.org/download.cgi" -ForegroundColor Yellow
        pause
        exit
    }
}

# Extraire Maven
Write-Host "Extraction de Maven..." -ForegroundColor Cyan
try {
    Expand-Archive -Path $mavenZip -DestinationPath $mavenDir -Force
    Write-Host "Extraction terminee!" -ForegroundColor Green
} catch {
    Write-Host "Erreur lors de l'extraction: $_" -ForegroundColor Red
    pause
    exit
}

# Nettoyer le fichier ZIP
Remove-Item $mavenZip -Force -ErrorAction SilentlyContinue

# Vérifier l'installation
$mvnPath = "$mavenDir\apache-maven-$mavenVersion\bin\mvn.cmd"
if (Test-Path $mvnPath) {
    Write-Host ""
    Write-Host "SUCCES! Maven est installe de maniere portable." -ForegroundColor Green
    Write-Host ""
    Write-Host "Emplacement: $mavenDir\apache-maven-$mavenVersion" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Version de Maven:" -ForegroundColor Cyan
    & $mvnPath -version
    Write-Host ""
    
    # Ajouter au PATH de la session actuelle
    $currentPath = $env:PATH
    $mavenBinPath = "$mavenDir\apache-maven-$mavenVersion\bin"
    if ($currentPath -notlike "*$mavenBinPath*") {
        $env:PATH = "$mavenBinPath;$currentPath"
        Write-Host "Maven ajoute au PATH de cette session." -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "IMPORTANT:" -ForegroundColor Yellow
    Write-Host "Pour utiliser Maven dans d'autres terminaux, ajoutez au PATH:" -ForegroundColor White
    Write-Host "$mavenBinPath" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Ou utilisez le chemin complet: $mvnPath" -ForegroundColor Gray
} else {
    Write-Host "Erreur: Maven n'a pas ete installe correctement." -ForegroundColor Red
}

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
