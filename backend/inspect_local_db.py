import sys
from pymongo import MongoClient

try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=3000)
    client.admin.command('ping')
except Exception as e:
    print(f"Failed to connect to local MongoDB: {e}")
    sys.exit(1)

print('=== LOCAL MONGODB DATABASES & COLLECTIONS ===')
for db_name in client.list_database_names():
    if db_name in ['admin', 'config', 'local']:
        continue
    db = client[db_name]
    cols = db.list_collection_names()
    if cols:
        print(f'\nDB: [{db_name}]')
        for col in cols:
            count = db[col].count_documents({})
            if count > 0:
                print(f'   {col:40s} → {count} docs')
client.close()
