@echo off
title AURA 3D Real Estate Launcher
echo Starting AURA 3D Real Estate Server...
set "PATH=C:\Users\iamku\.gemini\antigravity\scratch\tools\nodejs;%PATH%"
cd /d "C:\Users\iamku\.gemini\antigravity\scratch\real-estate-3d"
start http://localhost:3000
npm run dev -- --host 0.0.0.0 --port 3000
pause
