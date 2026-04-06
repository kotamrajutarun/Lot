@echo off
setlocal EnableExtensions
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is not in PATH. Install Node 22+ from https://nodejs.org
  pause
  exit /b 1
)

echo.
echo  Canada Lotto Analyzer - how to run
echo  -----------------------------------
echo  [1] Web browser  - Next.js dev server ^(http://localhost:3000^)
echo  [2] Android      - Build web, sync Capacitor, run on emulator/device
echo  [3] Android Studio - Open native project ^(build/sync first if you changed web^)
echo  [4] Web production preview - build `out\` then static server ^(port 3000^)
echo  [Q] Quit
echo.

set /p "CHOICE=Enter 1-4 or Q: "

if /i "%CHOICE%"=="Q" exit /b 0
if "%CHOICE%"=="1" goto webdev
if "%CHOICE%"=="2" goto android
if "%CHOICE%"=="3" goto studio
if "%CHOICE%"=="4" goto webprod

echo Invalid choice.
pause
exit /b 1

:webdev
echo.
echo Starting Next.js dev server...
echo Your browser will open when the app is ready ^(http://localhost:3000^).
echo Press Ctrl+C to stop.
echo.
call :launchBrowserWhenPortOpen 3000 "http://localhost:3000/"
call npm run dev
goto end

:android
echo.
echo Building web ^(out/^) and syncing Capacitor, then running Android...
echo Ensure Android emulator is running or a device is connected with USB debugging.
echo.
call npm run cap:run:android
goto end

:studio
echo.
echo Syncing latest web build into android/, then opening Android Studio...
call npm run cap:build
if errorlevel 1 (
  echo cap:build failed.
  pause
  exit /b 1
)
call npx cap open android
goto end

:webprod
echo.
echo Building static export to out\ ...
call npm run build
if errorlevel 1 (
  echo build failed.
  pause
  exit /b 1
)
echo.
echo Serving out\ on http://localhost:3000  ^(npx serve^)
echo Your browser will open when the server is ready.
echo Press Ctrl+C to stop.
echo.
call :launchBrowserWhenPortOpen 3000 "http://localhost:3000/"
call npx --yes serve out -l 3000
goto end

rem Args: %1 = TCP port, %2 = URL to open (poll 127.0.0.1 until the port accepts connections).
:launchBrowserWhenPortOpen
start "" powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "for ($i=0; $i -lt 120; $i++) { try { $t = New-Object System.Net.Sockets.TcpClient; $t.Connect('127.0.0.1', %~1); $t.Close(); Start-Process '%~2'; exit 0 } catch { Start-Sleep -Milliseconds 500 } }"
exit /b 0

:end
pause
