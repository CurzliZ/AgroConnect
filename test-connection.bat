<<<<<<< HEAD
@echo off
REM AgroConnect - Connection Test (Windows)

echo.
echo ========================================
echo    AgroConnect Connection Test
echo ========================================
echo.

echo Testing Backend...
echo Checking http://localhost:5000/api/health
timeout /t 2 /nobreak > nul

REM Test if backend is running
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:5000/api/health' -UseBasicParsing; if ($response.StatusCode -eq 200) { Write-Host '✅ Backend is running!' } } catch { Write-Host '❌ Backend is not responding' }"

echo.
echo.
echo ========================================
echo Connection URLs:
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ========================================
echo.

pause
=======
@echo off
REM AgroConnect - Connection Test (Windows)

echo.
echo ========================================
echo    AgroConnect Connection Test
echo ========================================
echo.

echo Testing Backend...
echo Checking http://localhost:5000/api/health
timeout /t 2 /nobreak > nul

REM Test if backend is running
powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost:5000/api/health' -UseBasicParsing; if ($response.StatusCode -eq 200) { Write-Host '✅ Backend is running!' } } catch { Write-Host '❌ Backend is not responding' }"

echo.
echo.
echo ========================================
echo Connection URLs:
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ========================================
echo.

pause
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
