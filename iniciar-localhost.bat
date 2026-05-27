@echo off
cd /d "%~dp0"
echo Iniciando SOS Idoso em http://localhost:3000
echo.
node server.js
echo.
echo Servidor encerrado.
pause
