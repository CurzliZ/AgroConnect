<<<<<<< HEAD
@echo off
REM AgroConnect - Quick Start (Windows)
REM This script starts both backend and frontend

cls
echo.
echo ========================================
echo    AgroConnect - Quick Start
echo ========================================
echo.

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
echo.

REM Start Backend
echo.
echo Starting Backend on port 5000...
echo.
start cmd /k "cd backend && npm install && npm start"

REM Wait for backend to start
timeout /t 5 /nobreak

REM Start Frontend
echo.
echo Starting Frontend on port 3000...
echo.
start cmd /k "cd frontend && npm install && npm start"

echo.
echo ========================================
echo ✅ Both servers starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Frontend will open automatically.
echo If not, open http://localhost:3000 in your browser.
echo ========================================
echo.
pause
=======
@echo off
REM AgroConnect - Quick Start (Windows)
REM This script starts both backend and frontend

cls
echo.
echo ========================================
echo    AgroConnect - Quick Start
echo ========================================
echo.

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found
echo.

REM Start Backend
echo.
echo Starting Backend on port 5000...
echo.
start cmd /k "cd backend && npm install && npm start"

REM Wait for backend to start
timeout /t 5 /nobreak

REM Start Frontend
echo.
echo Starting Frontend on port 3000...
echo.
start cmd /k "cd frontend && npm install && npm start"

echo.
echo ========================================
echo ✅ Both servers starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Frontend will open automatically.
echo If not, open http://localhost:3000 in your browser.
echo ========================================
echo.
pause
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
