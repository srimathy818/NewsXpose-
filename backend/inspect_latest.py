
import pymongo
from datetime import datetime

print("\n--- MongoDB Inspection ---")
try:
    client = pymongo.MongoClient("mongodb://localhost:27017/")
    db = client["newschecker_db"]
    coll = db["news_history"]
    
    total = coll.count_documents({})
    print(f"Total entries in 'news_history': {total}")
    
    print("\n--- Latest 5 Entries (Sorted by Created At Descending) ---")
    # Sort by created_at descending (-1)
    cursor = coll.find().sort("created_at", -1).limit(5)
    
    for doc in cursor:
        created = doc.get('created_at', 'No Date')
        text = doc.get('text', 'No Text')
        print(f"Time: {created} | Text: {text[:50]}...")
        
except Exception as e:
    print(f"Error inspecting MongoDB: {e}")
