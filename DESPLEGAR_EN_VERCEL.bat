@echo off
title DESPLEGANDO EN VERCEL (adso-tic) - ALEJO FAST FOOD KILLA
color 0B
cd /d "%~dp0"

echo ====================================================================
echo         DESPLIEGUE OFICIAL EN VERCEL - EQUIPO ADSO-TIC
echo ====================================================================
echo.
echo Organizacion / Scope: adso-tic (https://vercel.com/adso-tic)
echo.
echo Desplegando aplicacion web en produccion...
echo.

call npx vercel --scope adso-tic --prod --yes

echo.
echo ====================================================================
echo Despliegue finalizado. Si tu enlace esta listo, abrelo en tu navegador.
echo ====================================================================
echo.
pause
