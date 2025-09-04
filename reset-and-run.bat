@echo off
echo ========================================
echo EXPENSE TRACKER - COMPLETE RESET & RUN
echo ========================================
echo.

echo Step 1: Cleaning up old files...
if exist "server\node_modules" rmdir /s "server\node_modules"
if exist "client\node_modules" rmdir /s "client\node_modules"
if exist "node_modules" rmdir /s "node_modules"
if exist "server\package-lock.json" del "server\package-lock.json"
if exist "client\package-lock.json" del "client\package-lock.json"
if exist "package-lock.json" del "package-lock.json"
echo Cleanup complete!
echo.

echo Step 2: Installing root dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install root dependencies
    pause
    exit /b 1
)
echo Root dependencies installed!
echo.

echo Step 3: Installing server dependencies...
cd server
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install server dependencies
    pause
    exit /b 1
)
echo Server dependencies installed!
cd ..
echo.

echo Step 4: Installing client dependencies...
cd client
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install client dependencies
    pause
    exit /b 1
)
echo Client dependencies installed!
cd ..
echo.

echo Step 5: Creating .env file...
call create-env.bat
echo.

echo Step 6: Starting the application...
echo.
echo Starting both frontend and backend...
npm run dev
echo.

pause
