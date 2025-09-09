@echo off
REM Script para abrir automáticamente la página localmente en Windows

REM Navegar a la carpeta del proyecto
cd /d %~dp0

REM Instalar dependencias
call npm install

REM Ejecutar el servidor de desarrollo
start cmd /k "npm run dev"

REM Esperar unos segundos para que el servidor inicie
timeout /t 5 >nul

REM Abrir el navegador automáticamente
start http://localhost:3000
