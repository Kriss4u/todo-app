@echo off
chcp 65001 >nul
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js не знайдено. Встанови його з https://nodejs.org & pause & exit /b 1)
start "" http://localhost:3000
call npm run dev
pause
