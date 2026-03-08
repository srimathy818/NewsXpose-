# MongoDB Setup - Quick Reference

Your Django app now uses **MongoDB for EVERYTHING** - no SQLite!

## 🚀 Quick Start (3 Steps)

### Step 1: Install Python 3.11 & Create Virtual Environment

```powershell
# Run the venv setup script
.\create_venv_python311.ps1

# Activate virtual environment
.\venv\Scripts\Activate.ps1
```

### Step 2: Install MongoDB

Download and install: https://www.mongodb.com/try/download/community

### Step 3: Setup Django with MongoDB

```powershell
# Run automated setup
.\setup_mongodb.ps1

# Create admin user
python manage.py createsuperuser

# Start server
python manage.py runserver
```

**Done!** Visit http://localhost:8000/admin/

---

## 📖 What Changed

### Before (SQLite)
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': 'db.sqlite3',
    }
}
```

### After (MongoDB)
```python
DATABASES = {
    'default': {
        'ENGINE': 'djongo',
        'NAME': 'newschecker_db',
        ...
    }
}
```

### Storage Architecture

```
All Data in MongoDB
├── auth_user (Django Users)
├── django_session (Sessions)
├── django_admin_log (Admin logs)
├── newschecker_newshistory (Your custom model)
└── All future models...
```

---

## 💻 Your Code Doesn't Change!

Django ORM works exactly the same:

```python
from django.contrib.auth.models import User
from newschecker.models import NewsHistory

# Create user → saves to MongoDB
user = User.objects.create_user(
    username='john',
    email='john@example.com',
    password='password123'
)

# Create news history → saves to MongoDB
NewsHistory.objects.create(
    user=user,
    content='News article...',
    result='Real News'
)

# Query → from MongoDB
history = NewsHistory.objects.filter(user=user)
```

Everything is stored in MongoDB, but you use the same Django code!

---

## ⚠️ Important Notes

### Python Version
- ✅ **Required**: Python 3.10 or 3.11
- ❌ **Won't work**: Python 3.12+ (including your current 3.14.2)
- **Solution**: Use virtual environment with Python 3.11

### Daily Workflow
```powershell
# Every time you work on the project:
cd D:\final\backend
.\venv\Scripts\Activate.ps1    # Activate venv
python manage.py runserver      # Start server
```

---

## 🔍 Verify MongoDB Data

### Option 1: MongoDB Compass (GUI)
- Open MongoDB Compass (installed with MongoDB)
- Connect to: `mongodb://localhost:27017`
- Browse database: `newschecker_db`

### Option 2: MongoDB Shell
```bash
mongosh
use newschecker_db
show collections
db.auth_user.find().pretty()
db.newschecker_newshistory.find().pretty()
```

### Option 3: Django Admin
- Visit: http://localhost:8000/admin/
- Login with your superuser
- View/edit all data through admin panel

---

## 📚 Documentation

- **Quick Setup**: This file
- **Detailed Guide**: [SETUP_FULL_MONGODB.md](SETUP_FULL_MONGODB.md)
- **Migration Guide**: [MONGODB_MIGRATION_GUIDE.md](MONGODB_MIGRATION_GUIDE.md)

---

## 🐛 Common Issues

### Issue: `pip` not recognized
**Solution**: Use `python -m pip` instead

### Issue: "No module named 'distutils'"
**Solution**: You're using Python 3.14. Create venv with Python 3.11

### Issue: "djongo requires Django<=4.2"
**Solution**: Already fixed in `requirements.txt`

### Issue: "Can't connect to MongoDB"
**Solution**: Start MongoDB service:
- Windows: Should start automatically
- Manual: Run `mongod` in a terminal

### Issue: Script execution blocked
**Solution**: 
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 🎯 What's Installed

| Package | Version | Purpose |
|---------|---------|---------|
| Django | 4.2 | Web framework |
| djongo | latest | MongoDB connector for Django |
| pymongo | 3.12.3 | MongoDB driver (required by djongo) |
| sqlparse | 0.2.4 | SQL parser (required by djongo) |
| djangorestframework | latest | REST API |
| django-cors-headers | latest | CORS for React frontend |

---

## ✅ Success Indicators

After setup, you should see:

1. **MongoDB collections created**:
   ```bash
   mongosh
   use newschecker_db
   show collections
   # Should show: auth_user, django_session, etc.
   ```

2. **Admin panel works**:
   - http://localhost:8000/admin/ loads
   - You can login with superuser
   - You can view/edit users

3. **API works**:
   - Signup creates users in MongoDB
   - Login authenticates from MongoDB
   - News predictions save to MongoDB

---

**Need help?** See [SETUP_FULL_MONGODB.md](SETUP_FULL_MONGODB.md) for detailed troubleshooting!
