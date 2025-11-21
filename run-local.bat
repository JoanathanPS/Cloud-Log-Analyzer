@echo off
setlocal
echo ===============================
echo Cloud Log Analyzer - Local Boot
echo ===============================

REM Ensure backend deps are installed
if not exist "%~dp0backend\node_modules" (
  pushd "%~dp0backend"
  call npm install
  popd
)

REM Ensure frontend deps are installed
if not exist "%~dp0frontend\node_modules" (
  pushd "%~dp0frontend"
  call npm install
  popd
)

start "Cloud Analyzer API" cmd /k "cd /d %~dp0backend && npm run dev"
start "Cloud Analyzer UI" cmd /k "cd /d %~dp0frontend && npm run dev"

echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo Streams:  ws://localhost:5000/stream/logs and /stream/alerts
endlocal

