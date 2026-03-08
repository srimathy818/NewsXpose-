
from pymongo import MongoClient
import os

try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=2000)
    db = client['newschecker_db']
    # List collections
    print(f"Collections: {db.list_collection_names()}")
    
    # Check news_history
    history = db['news_history']
    count = history.count_documents({})
    print(f"Total entries in news_history: {count}")
    
    # Show last 5
    for doc in history.find().sort('created_at', -1).limit(5):
        print(doc)
        
except Exception as e:
    print(f"Error: {e}")
