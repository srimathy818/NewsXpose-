import pymongo
from pymongo import MongoClient

def test_mongodb_connection():
    try:
        client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=5000)
        db = client['newschecker_db']
        coll = db['news_history']
        docs = list(coll.find().sort('created_at', -1).limit(5))
        print("Last 5 documents in news_history:")
        for doc in docs:
            print(doc)
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_mongodb_connection()
