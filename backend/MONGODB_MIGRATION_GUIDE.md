# MongoDB Migration Guide (Hybrid Approach)

This guide uses a **hybrid approach**: Django continues to use SQLite for authentication and admin, while MongoDB is used directly via PyMongo for custom data (like NewsHistory).

## Why Hybrid Approach?

**Problem**: Djongo doesn't support Django 6.x (only up to Django 4.x)

**Solution**: 
- ✅ Keep SQLite for Django's built-in models (User, Session, Admin)
- ✅ Use PyMongo directly for custom collections (NewsHistory, etc.)
- ✅ Best of both worlds - no compatibility issues!

## Prerequisites

1. **Install MongoDB** on your system:
   - **Windows**: Download from [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   - **Mac**: `brew install mongodb-community`
   - **Linux**: Follow [official installation guide](https://docs.mongodb.com/manual/administration/install-on-linux/)

2. **Start MongoDB service**:
   - **Windows**: MongoDB should start automatically after installation, or run `mongod` in command prompt
   - **Mac/Linux**: `brew services start mongodb-community` or `sudo systemctl start mongod`

3. **Verify MongoDB is running**:
   ```bash
   mongosh
   # or
   mongo
   ```
   If connected successfully, you'll see the MongoDB shell.

## Migration Steps

### Step 1: Install Python Dependencies

Install the updated dependencies:

```powershell
cd backend
pip install -r requirements.txt
```

Installed packages:
- `pymongo>=4.0.0` - MongoDB Python driver (latest version, compatible with Django 6.x)

### Step 2: Database Configuration

Already updated in `settings.py`! The configuration uses:
- **SQLite**: For Django auth, sessions, admin (default Django features)
- **MongoDB**: For custom data via PyMongo (configured in `MONGODB_SETTINGS`)

**Optional**: If you need MongoDB authentication, update `MONGODB_SETTINGS` in `settings.py`:
```python
MONGODB_SETTINGS = {
    'host': 'localhost',
    'port': 27017,
    'database': 'newschecker_db',
    'username': 'your_username',
    'password': 'your_password',
    'authSource': 'admin',
}
```

### Step 3: Run Django Migrations (for SQLite Auth)

Since we're keeping SQLite for Django's built-in features:

```powershell
cd backend
python manage.py migrate
```

This creates the necessary tables for User, Session, etc. in SQLite.

### Step 4: Test MongoDB Connection

```powershell
python test_mongodb_connection.py
```

You should see "✅ MongoDB connection successful!"

### Step 5: Create Superuser (Admin)

```powershell
python manage.py createsuperuser
```

### Step 6: Using MongoDB in Your Views

The MongoDB manager is already set up in `newschecker/mongodb.py`. Use it like this:

```python
from newschecker.mongodb import news_history

# Save a prediction
record_id = news_history.create(
    user_id=user.id,
    content="News article text...",
    result="Real News"
)

# Get user history
history = news_history.get_by_user(user_id=user.id, limit=50)

# Delete a record
news_history.delete(record_id)
```

See `newschecker/views_mongodb_example.py` for complete examples!

### Step 7: Test the Application

```powershell
# Run the development server
python manage.py runserver

# In another terminal, test the API
python test_api.py
```

## Data Migration (If You Have Existing NewsHistory Data)

If you have existing NewsHistory records in SQLite that you want to move to MongoDB:

### Option 1: Manual Python Script

Create a migration script `migrate_newshistory_to_mongodb.py`:

```python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import NewsHistory
from newschecker.mongodb import news_history

# Get all records from SQLite
sqlite_records = NewsHistory.objects.all()

print(f"Found {sqlite_records.count()} records to migrate")

# Migrate to MongoDB
for record in sqlite_records:
    try:
        news_history.create(
            user_id=record.user.id,
            content=record.content,
            result=record.result
        )
        print(f"✅ Migrated record {record.id}")
    except Exception as e:
        print(f"❌ Failed to migrate record {record.id}: {e}")

print("Migration complete!")
```

Run it with: `python migrate_newshistory_to_mongodb.py`

### Option 2: Keep Both

You can keep the Django model in SQLite and gradually transition:
1. Write new records to MongoDB only
2. Read from both SQLite and MongoDB
3. Eventually phase out SQLite reads

## Verification

1. **Check MongoDB database**:
   ```bash
   mongosh
   use newschecker_db
   show collections
   db.newschecker_newshistory.find().pretty()
   db.auth_user.find().pretty()
   ```

2. **Test API endpoints**:
   - Signup: `POST http://localhost:8000/api/signup/`
   - Login: `POST http://localhost:8000/api/login/`
   - Predict: `POST http://localhost:8000/api/predict/`

## Key Differences

### Hybrid Approach (SQLite + MongoDB):

1. **Django Models (SQLite)**:
   - User authentication
   - Sessions
   - Admin panel
   - Any built-in Django features

2. **MongoDB (PyMongo)**:
   - NewsHistory collection
   - Any custom data
   - Flexible schema
   - Better for large-scale document storage

3. **IDs**: 
   - SQLite uses auto-increment integers
   - MongoDB uses ObjectId (converted to string in API responses)

## Troubleshooting

### Error: "No module named 'pymongo'"
```powershell
pip install pymongo
```

### Error: "pymongo.errors.ServerSelectionTimeoutError"
- MongoDB is not running. Start MongoDB service.
- Check if MongoDB is running on the correct port (default: 27017)
- Run `python test_mongodb_connection.py` to verify

### Error: "Can't connect to MongoDB"
- Verify MongoDB is running: `mongosh` or `mongo`
- Check firewall settings
- Verify host and port in `MONGODB_SETTINGS` in settings.py

### Django migration errors
```powershell
# These only affect SQLite tables, not MongoDB
python manage.py migrate
```

## MongoDB GUI Tools (Optional)

For easier database management:
- **MongoDB Compass** (official GUI): https://www.mongodb.com/products/compass
- **Robo 3T** (formerly Robomongo): https://robomongo.org/

## Next Steps

1. Install and start MongoDB
2. Run migrations: `python manage.py migrate`
3. Create superuser: `python manage.py createsuperuser`
4. Test your application
5. (Optional) Migrate existing data from SQLite

## Architecture Overview

```
┌─────────────────────────────────────────┐
│         Django Application              │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────┐    ┌──────────────┐  │
│  │   SQLite     │    │   MongoDB    │  │
│  ├──────────────┤    ├──────────────┤  │
│  │ • User       │    │ • NewsHistory│  │
│  │ • Session    │    │ • Future     │  │
│  │ • Admin      │    │   Collections│  │
│  │ • Groups     │    │              │  │
│  │ • Permissions│    │              │  │
│  └──────────────┘    └──────────────┘  │
│                                         │
│  Django ORM          PyMongo Direct     │
└─────────────────────────────────────────┘
```

This hybrid approach gives you:
- ✅ Full Django admin panel functionality
- ✅ Standard Django authentication
- ✅ MongoDB's flexibility for custom data
- ✅ No compatibility issues with Django 6.x
- ✅ Easy to scale specific collections to MongoDB
