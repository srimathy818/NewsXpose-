# Quick Start: MongoDB Setup

Follow these simple steps to get MongoDB working with your Django app.

## 1. Install Dependencies

```powershell
cd backend
pip install -r requirements.txt
```

This installs `pymongo` and other required packages.

## 2. Install & Start MongoDB

### Windows
1. Download [MongoDB Community Server](https://www.mongodb.com/try/download/community)
2. Install it (MongoDB Compass will also be installed - useful GUI tool!)
3. MongoDB should start automatically

### Mac
```bash
brew install mongodb-community
brew services start mongodb-community
```

### Linux
```bash
# Ubuntu/Debian
sudo apt-get install mongodb
sudo systemctl start mongod
```

## 3. Verify MongoDB is Running

```powershell
python test_mongodb_connection.py
```

Expected output:
```
✅ MongoDB connection successful!
✅ MongoDB version: X.X.X
```

## 4. Run Django Migrations (for Auth)

```powershell
python manage.py migrate
python manage.py createsuperuser
```

## 5. Start Using MongoDB in Your Code

```python
from newschecker.mongodb import news_history

# Save data
record_id = news_history.create(
    user_id=1,
    content="Some news article text",
    result="Real News"
)

# Get data
history = news_history.get_by_user(user_id=1)
```

See [views_mongodb_example.py](newschecker/views_mongodb_example.py) for complete examples!

## 6. View Your Data

**Option 1: MongoDB Compass (GUI)**
- Already installed with MongoDB Community Server
- Connect to: `mongodb://localhost:27017`
- Browse database: `newschecker_db`

**Option 2: MongoDB Shell**
```bash
mongosh
use newschecker_db
db.news_history.find().pretty()
```

## That's it! 🎉

Your app now uses:
- **SQLite** for User authentication and Django admin
- **MongoDB** for NewsHistory and custom data

Both databases work together seamlessly!

---

For more details, see [MONGODB_MIGRATION_GUIDE.md](MONGODB_MIGRATION_GUIDE.md)
