@echo off
REM Script batch pour démarrer le frontend (contourne PowerShell ExecutionPolicy)

cd /d "%~dp0"
echo 🚀 Démarrage du Frontend Angular...

if not exist "node_modules" (
    echo 📦 Installation des dépendances...
    call npm install
    if errorlevel 1 (
        echo ❌ Erreur lors de l'installation
        pause
        exit /b 1
    )
)

echo ✅ Démarrage du serveur Angular sur http://localhost:4200
call npm start

