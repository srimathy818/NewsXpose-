import pymongo
from pymongo import MongoClient

def inspect_other_coll():
    try:
        client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=5000)
        db = client['newschecker_db']
        coll = db['newschecker_newshistory']
        docs = list(coll.find())
        print("Documents in newschecker_newshistory:")
        for doc in docs:
            print(doc)
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    inspect_other_coll()
