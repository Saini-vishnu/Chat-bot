@echo off
ECHO.
ECHO ========================================
ECHO   Real-Time Chat Application Installer
ECHO ========================================
ECHO.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    ECHO ERROR: Node.js is not installed. Please install Node.js first.
    ECHO Download from: https://nodejs.org/
    pause
    exit /b 1
)

ECHO Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    ECHO ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

ECHO.
ECHO Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    ECHO ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

ECHO.
ECHO ========================================
ECHO   Installation Complete!
ECHO ========================================
ECHO.
ECHO To start the application, follow these steps:
ECHO.
ECHO 1. In Terminal 1, navigate to the backend folder and run:
ECHO    cd backend
ECHO    npm run dev
ECHO.
ECHO 2. In Terminal 2, navigate to the frontend folder and run:
ECHO    cd frontend
ECHO    npm start
ECHO.
ECHO The chat app will open automatically at http://localhost:3000
ECHO Backend will be running on http://localhost:5000
ECHO.
ECHO Happy Chatting!
ECHO ========================================
ECHO.
pause
