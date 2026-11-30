@echo off
title SUBIENDO A GITHUB - ALEJO FAST FOOD KILLA (damanza2011)
color 0A
cd /d "%~dp0"

echo ====================================================================
echo       SUBIENDO TU PROYECTO A TU REPOSITORIO GITHUB OFICIAL
echo ====================================================================
echo.
echo Cuenta GitHub: https://github.com/damanza2011
echo Repositorio Destino: https://github.com/damanza2011/alejo-fast-food-killa.git
echo.

if not exist .git (
    echo Inicializando repositorio Git local...
    git init
    git branch -M main
    git remote add origin https://github.com/damanza2011/alejo-fast-food-killa.git
)

echo Preparando archivos y confirmando cambios...
git add .
git commit -m "feat: lanzamiento oficial de Alejo Fast Food Killa - Cocina Oculta Barranquilla"

echo.
echo Subiendo cambios a la rama main de damanza2011...
git push -u origin main

echo.
echo ====================================================================
if %ERRORLEVEL% EQU 0 (
    echo [EXITO] Archivos subidos exitosamente a GitHub!
    echo Ya puedes vincularlo o desplegarlo en Vercel con la cuenta adso-tic.
) else (
    echo Si es la primera vez, asegurate de haber creado el repositorio vacio:
    echo "alejo-fast-food-killa" en tu cuenta: https://github.com/new
)
echo ====================================================================
echo.
pause
