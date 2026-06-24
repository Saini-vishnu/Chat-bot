@echo off
ECHO.
ECHO ========================================
ECHO   Starting Chat Application
ECHO ========================================
ECHO.
ECHO Please ensure you have Node.js installed.
ECHO.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    ECHO ERROR: Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if backend dependencies are installed
if not exist backend\node_modules (
    ECHO Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

REM Check if frontend dependencies are installed
if not exist frontend\node_modules (
    ECHO Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

ECHO.
ECHO Starting backend server...
start cmd /k "cd backend && npm run dev"

ECHO Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak

ECHO Starting frontend server...
start cmd /k "cd frontend && npm start"

ECHO.
ECHO ========================================
ECHO   Chat Application Started!
ECHO ========================================
ECHO.
ECHO Backend: http://localhost:5000
ECHO Frontend: http://localhost:3000
ECHO.
ECHO Two terminal windows should open automatically.
ECHO If not, manually navigate to backend and frontend folders
ECHO and run: npm run dev (backend) and npm start (frontend)
ECHO.
