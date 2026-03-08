
import os
import django
import sys

# Add the current directory to sys.path
sys.path.append(os.getcwd())

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import NewsHistory
from django.contrib.auth.models import User

def test_storage():
    print("Testing storage...")
    try:
        # Create a test entry
        entry = NewsHistory.objects.create(
            text="Manual test storage " + str(os.getpid()),
            result="Test Result",
            detailed_analysis="Testing if it goes to Mongo",
            type="test"
        )
        print(f"Successfully created entry with ID: {entry.id}")
        
        # Check count
        count = NewsHistory.objects.count()
        print(f"Total entries in NewsHistory: {count}")
        
        # Verify collection name via pymongo for absolute certainty
        import pymongo
        client = pymongo.MongoClient("mongodb://localhost:27017/")
        db = client["newschecker_db"]
        
        print("\nCollections in newschecker_db:")
        for coll in db.list_collection_names():
            print(f" - {coll} (count: {db[coll].count_documents({})})")
            
        # Check news_history specifically
        last_doc = db["news_history"].find_one(sort=[("_id", -1)])
        print(f"\nLast doc in 'news_history': {last_doc}")
        
        last_doc_alt = db["newschecker_newshistory"].find_one(sort=[("_id", -1)])
        print(f"Last doc in 'newschecker_newshistory': {last_doc_alt}")

    except Exception as e:
        print(f"Error during storage test: {e}")

if __name__ == "__main__":
    test_storage()
