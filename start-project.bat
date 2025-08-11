@echo off
echo ========================================
echo    Zaala Society - Project Starter
echo ========================================
echo.

echo Starting MongoDB (if not already running)...
net start MongoDB >nul 2>&1
if %errorlevel% neq 0 (
    echo MongoDB is already running or not installed
) else (
    echo MongoDB started successfully
)

echo.
echo Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm start"

echo.
echo Starting Frontend Server...
cd ..\frontend
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo    Servers are starting...
echo ========================================
echo Backend: http://localhost:3002
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul 