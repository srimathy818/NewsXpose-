import pymongo
from pymongo import MongoClient

def test_mongodb_connection():
    try:
        client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=5000)
        client.server_info()
        print("MongoDB connection successful!")
        db = client['newschecker_db']
        collections = db.list_collection_names()
        print(f"Collections in newschecker_db: {collections}")
        for coll in collections:
            count = db[coll].count_documents({})
            print(f" - {coll}: {count} documents")
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_mongodb_connection()
