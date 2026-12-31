@echo off
chcp 65001 >nul
title Stockfish Localhost GUI
cd /d "%~dp0"

echo Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH.
    pause
    exit /b 1
)

echo Checking Flask...
python -c "import flask" >nul 2>&1
if errorlevel 1 (
    echo Flask not found. Installing Flask...
    pip install flask
    if errorlevel 1 (
        echo [ERROR] Failed to install Flask.
        pause
        exit /b 1
    )
)

echo Starting server and opening browser...
start "" cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:8080"
python server.py

pause
