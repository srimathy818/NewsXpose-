
import pymongo
import sys

try:
    client = pymongo.MongoClient("mongodb://localhost:27017/")
    db = client["newschecker_db"]
    print("Connected to MongoDB successfully!")
    print("Databases:", client.list_database_names())
except Exception as e:
    print(f"Error connecting to MongoDB: {e}")
    sys.exit(1)
