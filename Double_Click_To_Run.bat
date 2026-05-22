@echo off
title ALI FLOUR MILL Server Launcher
echo ==========================================================
echo       ALI FLOUR MILL - QUEUE BOARD LAUNCHER
echo ==========================================================
echo.
echo [1/2] Opening the queue board in your web browser...
start "" "http://localhost:5173"

echo.
echo [2/2] Starting the background HTTP Web Server on port 5173...
echo.
echo IMPORTANT: Keep this window open while using the website!
echo To stop the server, just close this window.
echo ==========================================================
echo.
python -m http.server 5173
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Python is not installed or port 5173 is already in use.
    echo Please make sure Python is installed and added to your system PATH.
    pause
)
