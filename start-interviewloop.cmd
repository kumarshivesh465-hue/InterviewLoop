@echo off
cd /d "%~dp0"
powershell -NoProfile -File "%~dp0start-services.ps1"
if errorlevel 1 (
  echo InterviewLoop could not start. Check the logs folder.
  pause
  exit /b 1
)
start "" http://127.0.0.1:8787/
