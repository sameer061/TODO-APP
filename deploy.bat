@echo off

echo 🚀 Starting Todo App deployment...

REM Backend setup
echo 📦 Setting up backend...
cd backend

REM Create virtual environment if it doesn't exist
if not exist ".venv" (
    echo Creating virtual environment...
    python -m venv .venv
)

REM Activate virtual environment
call .venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Run migrations
echo Running database migrations...
python manage.py makemigrations
python manage.py migrate

REM Create superuser
echo Create a superuser for admin access...
python manage.py createsuperuser

REM Collect static files
echo Collecting static files...
python manage.py collectstatic --noinput

REM Frontend setup
echo 📦 Setting up frontend...
cd frontend

REM Install frontend dependencies
echo Installing frontend dependencies...
npm install

REM Build frontend
echo Building frontend...
npm run build

echo ✅ Deployment completed successfully!
echo.
echo 🌐 Access points:
echo    Frontend: http://localhost:5175/
echo    Backend API: http://127.0.0.1:8000/
echo    Admin Panel: http://127.0.0.1:8000/admin/
echo    API Docs: http://127.0.0.1:8000/docs/
echo.
echo 🚀 To start the servers:
echo    Backend: cd backend ^&^& python manage.py runserver
echo    Frontend: cd backend/frontend ^&^& npm run dev

pause
