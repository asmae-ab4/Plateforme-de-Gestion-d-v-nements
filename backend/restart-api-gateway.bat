@echo off
REM Script pour redémarrer l'API Gateway

cd /d "%~dp0api-gateway"

REM Configurer Maven
set MAVEN_HOME=%USERPROFILE%\maven\apache-maven-3.9.9
if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    set PATH=%MAVEN_HOME%\bin;%PATH%
) else (
    echo ❌ Maven non trouvé. Exécutez d'abord download-maven-portable.ps1
    pause
    exit /b 1
)

echo ✅ Démarrage de l'API Gateway sur le port 8080...
echo    Attendez le message 'Started ApiGatewayApplication'
echo.

mvn spring-boot:run
