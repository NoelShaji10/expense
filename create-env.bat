@echo off
echo Creating .env file in server directory...
echo.

cd server

echo MONGODB_URI=mongodb+srv://noelantoshaji:admin@noel1234.bt4ury0.mongodb.net/expense-tracker?retryWrites=true&w=majority > .env
echo PORT=5000 >> .env
echo NODE_ENV=development >> .env

echo .env file created successfully!
echo.
echo Content of .env file:
echo.
type .env
echo.
echo Now you can run the application!
echo.
pause
