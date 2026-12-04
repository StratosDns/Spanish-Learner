@echo off
REM Camino al B2: starts a tiny local web server and opens the course in your browser.
cd /d "%~dp0"
where node >nul 2>nul && node tools\build.js --local
start "" http://localhost:8765/
where python >nul 2>nul && (python -m http.server 8765) || (where py >nul 2>nul && (py -m http.server 8765) || (npx --yes http-server -p 8765 .))
