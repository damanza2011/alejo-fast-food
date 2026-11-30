@echo off
title ALEJO FAST FOOD KILLA - Publicar en Internet
color 0A
cd /d "%~dp0"

:menu
cls
echo ====================================================================
echo      ALEJO FAST FOOD KILLA - ASISTENTE DE PUBLICACION RAPIDA
echo ====================================================================
echo.
echo Selecciona lo que deseas hacer:
echo.
echo  [1] Subir cambios a GitHub (damanza2011/alejo-fast-food)
echo  [2] Abrir tu panel de Vercel (https://vercel.com/adso-tic)
echo  [3] Probar la pagina en mi computador (Modo local en http://localhost:3020)
echo  [4] Salir
echo.
echo ====================================================================
set /p opcion="Digita tu opcion (1, 2, 3 o 4) y presiona Enter: "

if "%opcion%"=="1" goto github
if "%opcion%"=="2" goto vercel
if "%opcion%"=="3" goto local
if "%opcion%"=="4" goto salir
goto menu

:github
cls
echo ====================================================================
echo Subiendo cambios a GitHub...
echo ====================================================================
echo Destino: https://github.com/damanza2011/alejo-fast-food.git
echo.
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo [EXITO] Cambios subidos correctamente!
    echo Vercel actualizara la web automaticamente en unos segundos.
) else (
    echo Si te pide autorizacion, confirma en la ventana de GitHub.
)
echo.
pause
goto menu

:vercel
cls
echo Abriendo tu panel de Vercel en el navegador...
start "" "https://vercel.com/adso-tic"
goto menu

:local
cls
start "" "INICIAR_WEB.bat"
goto menu

:salir
exit
