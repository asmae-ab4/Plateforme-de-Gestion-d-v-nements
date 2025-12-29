# Script PowerShell pour installer Maven automatiquement
# Nécessite des droits administrateur

Write-Host "=== Installation de Maven ===" -ForegroundColor Cyan
Write-Host ""

# Vérifier si Chocolatey est installé
$chocoInstalled = Get-Command choco -ErrorAction SilentlyContinue

if ($chocoInstalled) {
    Write-Host "Chocolatey detecte. Installation de Maven via Chocolatey..." -ForegroundColor Green
    choco install maven -y
    Write-Host ""
    Write-Host "Maven installe avec succes!" -ForegroundColor Green
    Write-Host "Veuillez fermer et rouvrir votre terminal, puis executer: mvn -version" -ForegroundColor Yellow
} else {
    Write-Host "Chocolatey n'est pas installe." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options d'installation:" -ForegroundColor Cyan
    Write-Host "1. Installer Chocolatey d'abord:" -ForegroundColor White
    Write-Host "   Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Installation manuelle:" -ForegroundColor White
    Write-Host "   - Telechargez Maven depuis: https://maven.apache.org/download.cgi" -ForegroundColor Gray
    Write-Host "   - Extrayez dans C:\Program Files\Apache\maven" -ForegroundColor Gray
    Write-Host "   - Ajoutez C:\Program Files\Apache\maven\bin au PATH" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Voir INSTALL_MAVEN.md pour les instructions detaillees." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Appuyez sur une touche pour continuer..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

