@echo off
rem Lancement local du site BLACK CLOVER AVENOR (Windows)
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Node.js et npm sont requis. Installez-les depuis https://nodejs.org puis relancez ce fichier.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installation des dependances, veuillez patienter...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] L'installation des dependances a echoue.
    pause
    exit /b 1
  )
)

echo Demarrage du serveur de developpement sur http://localhost:5173 ...
call npm run dev
pause
