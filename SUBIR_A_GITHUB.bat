@echo off
title SUBIENDO A GITHUB - ALEJO FAST FOOD (damanza2011)
color 0A
cd /d "%~dp0"

echo ====================================================================
echo       SUBIENDO PROYECTO ACTUALIZADO CON ESTILOS COMPLETOS
echo ====================================================================
echo.
echo Repositorio Destino: https://github.com/damanza2011/alejo-fast-food.git
echo.
echo Subiendo rama main...
git push -u origin main --force

echo.
echo ====================================================================
if %ERRORLEVEL% EQU 0 (
    echo [EXITO TOTAL] Codigo subido correctamente a tu GitHub!
    echo Vercel actualizara el despliegue en pocos segundos con el diseno completo.
) else (
    echo Si te solicita inicio de sesion, autoriza en tu navegador.
)
echo ====================================================================
echo.
pause
