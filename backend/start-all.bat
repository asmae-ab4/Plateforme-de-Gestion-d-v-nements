@echo off
REM Script de démarrage des micro-services
REM Ce script doit être exécuté depuis le dossier backend

REM Ajouter Maven portable au PATH si disponible
set "MAVEN_HOME=%USERPROFILE%\maven\apache-maven-3.9.9"
if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    set "PATH=%MAVEN_HOME%\bin;%PATH%"
)

echo Starting Event Platform Microservices...
echo.

echo Starting Eureka Server...
start "Eureka Server" cmd /k "cd /d %~dp0eureka-server && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting Config Server...
start "Config Server" cmd /k "cd /d %~dp0config-server && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting User Service...
start "User Service" cmd /k "cd /d %~dp0user-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting Event Service...
start "Event Service" cmd /k "cd /d %~dp0event-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting Reservation Service...
start "Reservation Service" cmd /k "cd /d %~dp0reservation-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting Payment Service...
start "Payment Service" cmd /k "cd /d %~dp0payment-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting Notification Service...
start "Notification Service" cmd /k "cd /d %~dp0notification-service && mvn spring-boot:run"
timeout /t 10 /nobreak >nul

echo Starting API Gateway...
start "API Gateway" cmd /k "cd /d %~dp0api-gateway && mvn spring-boot:run"
timeout /t 5 /nobreak >nul

echo.
echo All services are starting...
echo Check Eureka Dashboard at http://localhost:8761
echo API Gateway is available at http://localhost:8080
pause
