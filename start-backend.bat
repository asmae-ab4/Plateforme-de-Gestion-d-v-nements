@echo off
REM Script de démarrage des micro-services depuis la racine du projet
REM Redirige vers le script dans le dossier backend

REM Ajouter Maven portable au PATH si disponible
set "MAVEN_HOME=%USERPROFILE%\maven\apache-maven-3.9.9"
if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    set "PATH=%MAVEN_HOME%\bin;%PATH%"
)

cd /d "%~dp0backend"
call "%~dp0backend\start-all.bat"

