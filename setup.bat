@echo off
echo ========================================
echo Zaala Society MERN Stack Setup
echo ========================================

echo.
echo Setting up Backend...
cd backend

echo Installing backend dependencies...
call npm install

echo Creating uploads directory...
if not exist "uploads" mkdir uploads

echo.
echo Backend setup complete!
echo.
echo Please create a .env file in the backend directory with the following content:
echo NODE_ENV=development
echo PORT=8000
echo MONGODB_URI=mongodb://localhost:27017/zaala_society
echo FRONTEND_URL=http://localhost:3002
echo JWT_SECRET=your_jwt_secret_key_here
echo JWT_EXPIRE=7d
echo.

cd ..

echo Setting up Frontend...
cd frontend

echo Installing frontend dependencies...
call npm install

echo.
echo Frontend setup complete!
echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To run the application:
echo 1. Start MongoDB service
echo 2. Open a terminal and run: cd backend ^&^& npm run dev
echo 3. Open another terminal and run: cd frontend ^&^& npm start
echo.
echo Backend will run on: http://localhost:8000
echo Frontend will run on: http://localhost:3002
echo.
pause 