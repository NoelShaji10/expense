@echo off
echo Installing Expense Tracker Dependencies...
echo.

echo Installing root dependencies...
npm install

echo.
echo Installing server dependencies...
cd server
npm install

echo.
echo Installing client dependencies...
cd ../client
npm install

echo.
echo Installation complete!
echo.
echo Next steps:
echo 1. Create a .env file in the server directory
echo 2. Start MongoDB service
echo 3. Run: npm run dev
echo.
pause
