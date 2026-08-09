@echo off
title ABTalks - 60 Day Challenge
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "%~dp0"
echo Starting ABTalks... your browser will open in a moment.
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:5173"
npm run dev
pause
