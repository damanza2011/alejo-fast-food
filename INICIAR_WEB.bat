@echo off
title ALEJO FAST FOOD KILLA - Cocina Oculta Barranquilla
color 0E
cd /d "%~dp0"

echo ====================================================================
echo         ALEJO FAST FOOD KILLA - COCINA OCULTA BARRANQUILLA
echo             Especialista en Comidas Rapidas - Chef Alejo
echo ====================================================================
echo.
echo Iniciando servidor local en el puerto 3020...
echo.

start "" "http://localhost:3020"
node scripts\local-server.js

pause
