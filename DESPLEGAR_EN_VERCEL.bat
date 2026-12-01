@echo off
title DESPLEGAR EN VERCEL (adso-tic) - ALEJO FAST FOOD KILLA
color 0B
cd /d "%~dp0"

echo ====================================================================
echo         DESPLIEGUE OFICIAL EN VERCEL - EQUIPO ADSO-TIC
echo ====================================================================
echo.
echo METODO 1 (RECOMENDADO):
echo Importar directamente desde la web en:
echo https://vercel.com/adso-tic
echo.
echo METODO 2 (DESDE CONSOLA):
echo Para publicar desde aqui, tu consola debe iniciar sesion en adso-tic.
echo.
echo [1] Iniciar sesion en Vercel con la cuenta adso-tic
echo [2] Desplegar ahora en produccion (npx vercel --prod)
echo [3] Salir
echo.
set /p opc="Selecciona una opcion (1, 2 o 3): "

if "%opc%"=="1" (
    call npx vercel login
    pause
    exit /b
)

if "%opc%"=="2" (
    call npx vercel --scope adso-tic --prod --yes
    pause
    exit /b
)

echo.
