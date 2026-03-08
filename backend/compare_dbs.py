
import sqlite3
from pymongo import MongoClient

print("--- Checking SQLite (db.sqlite3) ---")
try:
    conn = sqlite3.connect('db.sqlite3')
    cur = conn.cursor()
    cur.execute("SELECT username, email FROM auth_user")
    users = cur.fetchall()
    print(f"Users in SQLite: {users}")
    
    cur.execute("SELECT count(*) FROM news_history")
    history_count = cur.fetchone()[0]
    print(f"History entries in SQLite: {history_count}")
    conn.close()
except Exception as e:
    print(f"SQLite error: {e}")

print("\n--- Checking MongoDB (newschecker_db) ---")
try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=2000)
    db = client['newschecker_db']
    users_coll = db['auth_user']
    users = list(users_coll.find({}, {"username": 1, "email": 1, "_id": 0}))
    print(f"Users in MongoDB: {users}")
    
    history_coll = db['news_history']
    print(f"History entries in MongoDB: {history_coll.count_documents({})}")
except Exception as e:
    print(f"MongoDB error: {e}")
