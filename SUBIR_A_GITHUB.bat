@echo off
title SUBIENDO A GITHUB - ALEJO FAST FOOD KILLA (damanza2011)
color 0A
cd /d "%~dp0"

echo ====================================================================
echo       SUBIENDO TU PROYECTO A TU REPOSITORIO GITHUB OFICIAL
echo ====================================================================
echo.
echo Repositorio Destino: https://github.com/damanza2011/alejo-fast-food-killa.git
echo.
echo [PASO OBLIGATORIO PREVIO]:
echo Si todavia no lo has creado en la web de GitHub, entra a:
echo https://github.com/new
echo y crealo con el nombre: alejo-fast-food-killa (sin marcar README)
echo.
echo Presiona cualquier tecla cuando el repositorio ya este creado en GitHub...
pause >nul

echo Subiendo archivos y rama main...
git push -u origin main

echo.
echo ====================================================================
if %ERRORLEVEL% EQU 0 (
    echo [EXITO TOTAL] Tu proyecto ya esta en tu GitHub:
    echo https://github.com/damanza2011/alejo-fast-food-killa
    echo.
    echo Ahora solo entra a: https://vercel.com/adso-tic
    echo Haz clic en "Add New..." - "Project" - "Import" y "Deploy".
) else (
    echo Hubo un inconveniente. Revisa si GitHub te pidio autenticacion en el navegador
    echo o confirma que el repositorio este creado en: https://github.com/damanza2011/alejo-fast-food-killa
)
echo ====================================================================
echo.
pause
