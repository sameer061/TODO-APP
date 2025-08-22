# 🚀 Todo App - Full Stack Project

A modern, full-stack Todo application built with **Django REST API** backend and **React** frontend, featuring beautiful UI with SweetAlert2 notifications.

## ✨ Features

### 🎯 Core Functionality
- ✅ **Create Tasks** - Add new todos with validation
- ✅ **Read Tasks** - View all tasks with status indicators
- ✅ **Update Tasks** - Edit task titles and toggle completion
- ✅ **Delete Tasks** - Remove individual or bulk completed tasks
- 🔄 **Real-time Updates** - Instant synchronization with backend

### 🎨 Modern UI/UX
- 📱 **Responsive Design** - Works on all devices
- 🎭 **Smooth Animations** - Hover effects and transitions
- 🎨 **Modern Color Scheme** - Professional blue/green palette
- 🍭 **SweetAlert2 Integration** - Beautiful notifications and confirmations
- 📊 **Progress Tracking** - Visual progress bar and completion stats
- 🎉 **Celebration Effects** - Special animations for achievements

### 🛠 Technical Features
- 🔒 **Django Admin Panel** - Backend management interface
- 🌐 **RESTful API** - Clean, organized endpoints
- 🔧 **CORS Enabled** - Cross-origin resource sharing
- 📝 **Data Validation** - Frontend and backend validation
- 🎯 **Error Handling** - Comprehensive error management

## 🏗 Tech Stack

### Backend
- **Django 5.2.5** - Web framework
- **Django REST Framework** - API development
- **SQLite** - Database (development)
- **django-cors-headers** - CORS support
- **Python 3.13** - Programming language

### Frontend
- **React 19.1** - UI library
- **Vite 7.1** - Build tool
- **Tailwind CSS 4.1** - Styling framework
- **Axios 1.11** - HTTP client
- **SweetAlert2** - Beautiful alerts
- **ESLint** - Code linting

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd python-rest-api
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

# Install dependencies
pip install django djangorestframework django-cors-headers

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Start development server
python manage.py runserver
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:5175/
- **Backend API**: http://127.0.0.1:8000/
- **Django Admin**: http://127.0.0.1:8000/admin/

## 📚 API Endpoints

### Tasks
- `GET /` - List all tasks
- `POST /add/` - Create new task
- `PUT /update/<id>/` - Update task
- `DELETE /delete/<id>/` - Delete task

### Example API Requests

#### Create Task
```bash
curl -X POST http://127.0.0.1:8000/add/ \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Django", "completed": false}'
```

#### Get All Tasks
```bash
curl http://127.0.0.1:8000/
```

#### Update Task
```bash
curl -X PUT http://127.0.0.1:8000/update/1/ \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Django REST Framework", "completed": true}'
```

## 🎮 How to Use

### Adding Tasks
1. Type your task in the input field
2. Press **Enter** or click **"Add Task"**
3. Get success notification

### Managing Tasks
- **Complete**: Click the circular checkbox
- **Edit**: Double-click task text or click edit icon
- **Delete**: Hover and click trash icon
- **Bulk Delete**: Use "Clear Completed" button

### Special Features
- 🎉 **Completion Celebration** - Animations when tasks completed
- 🏆 **All Done Celebration** - Special alert when all tasks finished
- 📊 **Progress Tracking** - Visual progress bar
- 🔔 **Smart Notifications** - Toast alerts for all actions

## 📁 Project Structure

```
backend/
├── backend/
│   ├── settings.py      # Django settings
│   ├── urls.py          # Main URL configuration
│   └── wsgi.py          # WSGI configuration
├── todo/
│   ├── models.py        # Todo model
│   ├── views.py         # API views
│   ├── serializers.py   # DRF serializers
│   ├── urls.py          # Todo app URLs
│   └── admin.py         # Admin configuration
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Todo.jsx # Main Todo component
│   │   ├── App.jsx      # Main App component
│   │   └── index.css    # Global styles
│   ├── package.json     # Frontend dependencies
│   └── vite.config.js   # Vite configuration
└── manage.py            # Django management script
```

## 🎨 UI Screenshots

### Main Interface
- Modern gradient background
- Card-based design
- Smooth hover effects
- Progress tracking

### Notifications
- Success toasts for completed actions
- Warning alerts for validation
- Confirmation dialogs for deletions
- Celebration animations

## 🔧 Development

### Backend Development
```bash
# Run tests
python manage.py test

# Check for issues
python manage.py check

# Create new migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate
```

### Frontend Development
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🚀 Production Deployment

### Backend (Django)
1. Set `DEBUG = False` in settings.py
2. Configure `ALLOWED_HOSTS`
3. Set up production database
4. Use production WSGI server (gunicorn)
5. Configure static files

### Frontend (React)
1. Run `npm run build`
2. Deploy build files to web server
3. Configure environment variables

## 🤝 Contributing

1. Fork the project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Django Team for the amazing web framework
- React Team for the powerful UI library
- Tailwind CSS for the utility-first CSS framework
- SweetAlert2 for beautiful notifications

---

⭐ **Star this repo if you found it helpful!** ⭐
