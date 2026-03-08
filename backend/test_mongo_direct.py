from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime

# Connect to MongoDB directly
client = MongoClient('mongodb://localhost:27017/')
db = client['newschecker_db']
collection = db['news_history']

print("=" * 60)
print("DIRECT MONGODB TEST")
print("=" * 60)

# Check what's in the collection
print(f"\nTotal documents: {collection.count_documents({})}")

# Show recent documents
print("\nRecent 5 documents:")
print("-" * 60)
for doc in collection.find().sort('created_at', -1).limit(5):
    print(f"\n_id: {doc.get('_id')}")
    print(f"Type of _id: {type(doc.get('_id'))}")
    print(f"Result: {doc.get('result')}")
    print(f"Type: {doc.get('type')}")
    print(f"Created: {doc.get('created_at')}")

# Try to insert a test document
print("\n\nInserting test document...")
test_doc = {
    "user_id": None,
    "text": "Test news for verification",
    "result": "Real News",
    "detailed_analysis": "This is a test",
    "type": "text",
    "created_at": datetime.now()
}

result = collection.insert_one(test_doc)
test_id = str(result.inserted_id)
print(f"✓ Inserted with ID: {test_id}")

# Try to retrieve it
print(f"\nTrying to retrieve ID: {test_id}")
retrieved = collection.find_one({"_id": ObjectId(test_id)})
if retrieved:
    print(f"✓ Successfully retrieved!")
    print(f"  Result: {retrieved.get('result')}")
else:
    print(f"❌ Could not retrieve!")

print("\n" + "=" * 60)
