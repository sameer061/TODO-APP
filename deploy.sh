#!/bin/bash

# Deployment script for Todo App

echo "🚀 Starting Todo App deployment..."

# Backend setup
echo "📦 Setting up backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d ".venv" ]; then
    echo "Creating virtual environment..."
    python -m venv .venv
fi

# Activate virtual environment
source .venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Run migrations
echo "Running database migrations..."
python manage.py makemigrations
python manage.py migrate

# Create superuser if needed
echo "Create a superuser for admin access..."
python manage.py createsuperuser

# Collect static files
echo "Collecting static files..."
python manage.py collectstatic --noinput

# Frontend setup
echo "📦 Setting up frontend..."
cd frontend

# Install frontend dependencies
echo "Installing frontend dependencies..."
npm install

# Build frontend
echo "Building frontend..."
npm run build

echo "✅ Deployment completed successfully!"
echo ""
echo "🌐 Access points:"
echo "   Frontend: http://localhost:5175/"
echo "   Backend API: http://127.0.0.1:8000/"
echo "   Admin Panel: http://127.0.0.1:8000/admin/"
echo "   API Docs: http://127.0.0.1:8000/docs/"
echo ""
echo "🚀 To start the servers:"
echo "   Backend: cd backend && python manage.py runserver"
echo "   Frontend: cd backend/frontend && npm run dev"
