@echo off
title SUBIR A GITHUB - ALEJO FAST FOOD (damanza2011)
color 0A
cd /d "%~dp0"

echo ====================================================================
echo             SUBIENDO A GITHUB Y ACTUALIZANDO VERCEL
echo ====================================================================
echo.
echo Destino: https://github.com/damanza2011/alejo-fast-food.git
echo.
git push -u origin main
echo.
echo ====================================================================
if %ERRORLEVEL% EQU 0 (
    echo [EXITO] Archivos subidos correctamente a tu GitHub!
    echo Vercel ahora desplegara la web con el diseno completo en pocos segundos.
) else (
    echo Si te solicita autorizacion, confirma en tu navegador.
)
echo ====================================================================
echo.
pause
