
from pymongo import MongoClient
try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=2000)
    print(f"Databases: {client.list_database_names()}")
except Exception as e:
    print(f"Error: {e}")
