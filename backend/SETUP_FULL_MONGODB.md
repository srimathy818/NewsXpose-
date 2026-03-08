# Full MongoDB Setup Guide (No SQLite)

This guide configures Django to use **MongoDB for EVERYTHING** - User authentication, sessions, admin panel, and all custom models.

## ⚠️ Important: Python Version Requirement

**Current Issue**: You're using Python 3.14.2, but `djongo` only works with **Python 3.10 or 3.11**.

**Why?**: Djongo requires Django <=4.2, and older Django versions need `distutils` which was removed in Python 3.12+.

## Solution: Use Virtual Environment with Python 3.11

### Step 1: Install Python 3.11

1. **Download Python 3.11**: https://www.python.org/downloads/release/python-3118/
2. Install it (make sure to check "Add Python to PATH")
3. Verify installation:
   ```powershell
   py -3.11 --version
   # Should show: Python 3.11.x
   ```

### Step 2: Create Virtual Environment

```powershell
# Navigate to backend folder
cd D:\final\backend

# Create virtual environment with Python 3.11
py -3.11 -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Verify you're using correct Python
python --version
# Should show: Python 3.11.x
```

**Note**: If PowerShell blocks script execution, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step 3: Install MongoDB

#### Windows
1. Download [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Install it (default settings are fine)
3. MongoDB should start automatically as a Windows service

#### Verify MongoDB is Running
```powershell
# Open new PowerShell window
mongosh
# Or
mongo

# If connected, you'll see MongoDB shell
```

### Step 4: Install Dependencies

**IMPORTANT**: Make sure your virtual environment is activated!

```powershell
# You should see (venv) in your prompt
(venv) PS D:\final\backend>

# Install all dependencies
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

This installs:
- Django 4.2 (compatible with Python 3.11 and djongo)
- djongo (Django MongoDB connector)
- pymongo 3.12.3 (specific version required by djongo)
- sqlparse 0.2.4 (specific version required by djongo)
- All other dependencies

### Step 5: Verify Installation

```powershell
# Test Django
python -c "import django; print(f'Django {django.VERSION}')"

# Test djongo
python -c "import djongo; print('Djongo installed')"

# Test pymongo
python -c "import pymongo; print(f'PyMongo {pymongo.version}')"
```

### Step 6: Test MongoDB Connection

```powershell
python test_mongodb_connection.py
```

Expected output:
```
✅ MongoDB connection successful!
✅ MongoDB version: X.X.X
```

### Step 7: Run Migrations

This creates all Django tables (User, Session, Admin, etc.) as MongoDB collections:

```powershell
# Create migrations
python manage.py makemigrations

# Apply migrations to MongoDB
python manage.py migrate
```

You should see:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, newschecker
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying admin.0001_initial... OK
  ...
```

### Step 8: Create Superuser

```powershell
python manage.py createsuperuser
```

Follow the prompts to create an admin user.

### Step 9: Start Development Server

```powershell
python manage.py runserver
```

Visit:
- **API**: http://localhost:8000/
- **Admin Panel**: http://localhost:8000/admin/

## ✅ Verification

Check MongoDB to see your collections:

```bash
mongosh
use newschecker_db
show collections
```

You should see collections like:
- `auth_user`
- `django_session`
- `newschecker_newshistory`
- etc.

## 🔄 Daily Workflow

**Every time you work on the project**:

```powershell
# 1. Navigate to backend
cd D:\final\backend

# 2. Activate virtual environment
.\venv\Scripts\Activate.ps1

# 3. Start MongoDB (if not running as service)
# (Usually automatic on Windows)

# 4. Run server
python manage.py runserver
```

## 📊 How It Works Now

```
┌─────────────────────────────────────┐
│      Django Application             │
│                                     │
│  ┌────────────────────────────┐    │
│  │       MongoDB              │    │
│  │  (newschecker_db)          │    │
│  ├────────────────────────────┤    │
│  │ • auth_user               │    │
│  │ • django_session          │    │
│  │ • django_admin_log        │    │
│  │ • auth_group              │    │
│  │ • auth_permission         │    │
│  │ • newschecker_newshistory │    │
│  │ • All future models       │    │
│  └────────────────────────────┘    │
│                                     │
│         Django ORM                  │
│    (works exactly the same!)        │
└─────────────────────────────────────┘
```

## 🎯 Key Points

1. **No SQLite**: Everything is stored in MongoDB
2. **Django ORM**: Use Django models as normal - no changes needed!
3. **Admin Panel**: Works exactly the same
4. **Authentication**: Django's User model works in MongoDB
5. **Sessions**: Stored in MongoDB
6. **Migrations**: Work exactly like with PostgreSQL/MySQL

## 💻 Using Models

Your existing code works without changes:

```python
from django.contrib.auth.models import User
from newschecker.models import NewsHistory

# Create user (saves to MongoDB)
user = User.objects.create_user(
    username='testuser',
    email='test@example.com',
    password='password123'
)

# Create news history (saves to MongoDB)
history = NewsHistory.objects.create(
    user=user,
    content='Some news text',
    result='Real News'
)

# Query works the same
all_history = NewsHistory.objects.filter(user=user)
```

## 🐛 Troubleshooting

### Error: "No module named 'distutils'"
- You're using Python 3.12+ 
- **Solution**: Use Python 3.11 in virtual environment

### Error: "djongo requires Django<=4.2"
- **Solution**: Already fixed in requirements.txt (Django 4.2)

### Error: "Can't connect to MongoDB"
- MongoDB is not running
- **Solution**: Start MongoDB service or run `mongod`

### Error: "Version conflict with pymongo"
- **Solution**: Uninstall and reinstall:
  ```powershell
  python -m pip uninstall -y pymongo djongo
  python -m pip install djongo pymongo==3.12.3
  ```

## 🔧 Advanced Configuration

### MongoDB Authentication (Optional)

If your MongoDB requires authentication, update `settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'djongo',
        'NAME': 'newschecker_db',
        'ENFORCE_SCHEMA': False,
        'CLIENT': {
            'host': 'mongodb://localhost:27017/',
            'username': 'your_username',
            'password': 'your_password',
            'authSource': 'admin',
            'authMechanism': 'SCRAM-SHA-1',
        }
    }
}
```

### Remote MongoDB (MongoDB Atlas)

```python
DATABASES = {
    'default': {
        'ENGINE': 'djongo',
        'NAME': 'newschecker_db',
        'ENFORCE_SCHEMA': False,
        'CLIENT': {
            'host': 'mongodb+srv://username:password@cluster.mongodb.net/',
        }
    }
}
```

## 📚 Additional Resources

- [Djongo Documentation](https://djongo.readthedocs.io/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Django Documentation](https://docs.djangoproject.com/)

## ❓ FAQ

**Q: Can I still use my Python 3.14 for other projects?**  
A: Yes! Virtual environments are isolated. You can use Python 3.14 globally and Python 3.11 in this project's venv.

**Q: Do I need to change my models?**  
A: No! Django models work exactly the same with djongo.

**Q: Can I use Django admin?**  
A: Yes! The admin panel works perfectly with MongoDB.

**Q: What about my ML models (fake_model.pkl)?**  
A: They work the same - no changes needed.

**Q: Can I migrate data from SQLite?**  
A: Yes, use Django's `dumpdata` and `loaddata` commands.

---

**Need help?** Check `MONGODB_MIGRATION_GUIDE.md` for more details!
