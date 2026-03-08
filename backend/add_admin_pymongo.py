import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.hashers import make_password
from pymongo import MongoClient
import datetime

client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=3000)
db = client['newschecker_db']
users = db['auth_user']

email = "admin@newsxpose.com"
existing = users.find_one({"username": email})

if existing:
    users.update_one(
        {"_id": existing["_id"]},
        {"$set": {
            "password": make_password("admin_password_123"),
            "is_superuser": True,
            "is_staff": True,
            "is_active": True
        }}
    )
    print("Updated existing admin user via PyMongo")
else:
    max_id = 0
    for u in users.find():
        if isinstance(u.get('id'), int) and u['id'] > max_id:
            max_id = u['id']
            
    users.insert_one({
        "id": max_id + 1,
        "username": email,
        "password": make_password("admin_password_123"),
        "is_superuser": True,
        "is_staff": True,
        "is_active": True,
        "email": email,
        "first_name": "Admin",
        "last_name": "User",
        "date_joined": datetime.datetime.utcnow()
    })
    print("Created new admin user via PyMongo")
