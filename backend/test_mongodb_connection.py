"""
Test MongoDB connection before running migrations.
Run this script to verify MongoDB is accessible.
"""

import pymongo
from pymongo import MongoClient

def test_mongodb_connection():
    try:
        # Connect to MongoDB (default localhost:27017)
        client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=5000)
        
        # Test the connection
        client.server_info()
        
        print("✅ MongoDB connection successful!")
        print(f"✅ MongoDB version: {client.server_info()['version']}")
        
        # List databases
        databases = client.list_database_names()
        print(f"\n📋 Available databases: {databases}")
        
        # Check if our database exists
        db_name = 'newschecker_db'
        if db_name in databases:
            print(f"✅ Database '{db_name}' already exists")
            db = client[db_name]
            collections = db.list_collection_names()
            if collections:
                print(f"📂 Collections in {db_name}:")
                for coll in collections:
                    count = db[coll].count_documents({})
                    print(f"   - {coll} ({count} documents)")
            else:
                print(f"📂 Database exists but no collections yet")
        else:
            print(f"ℹ️  Database '{db_name}' will be created on first Django migration")
        
        client.close()
        return True
        
    except pymongo.errors.ServerSelectionTimeoutError as e:
        print("❌ MongoDB connection failed!")
        print("   Make sure MongoDB is running:")
        print("   - Windows: Start MongoDB service or run 'mongod'")
        print("   - Mac: 'brew services start mongodb-community'")
        print("   - Linux: 'sudo systemctl start mongod'")
        print(f"\n   Error: {e}")
        return False
        
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

if __name__ == "__main__":
    print("Testing MongoDB connection...\n")
    test_mongodb_connection()
