
import os
import django
from django.conf import settings

# Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import TruthReport
from newschecker.mongo_utils import get_db_handle
import pymongo

def diagnose_reports():
    print("--- Django ORM Check ---")
    try:
        report_count = TruthReport.objects.count()
        print(f"TruthReport Count (ORM): {report_count}")
        
        latest = TruthReport.objects.last()
        if latest:
            print(f"Latest Report (ORM): {latest.title} (ID: {latest.id})")
        else:
            print("No reports found via ORM.")
    except Exception as e:
        print(f"ORM Error: {e}")

    print("\n--- MongoDB Direct Check ---")
    try:
        db = get_db_handle()
        if db is None:
            # Fallback connection if utils fail
            client = pymongo.MongoClient("mongodb://localhost:27017/")
            db = client["newschecker_db"]
            
        print(f"Database: {db.name}")
        collections = db.list_collection_names()
        print("Collections:", collections)
        
        possible_names = ["truth_reports", "truth-reports", "newschecker_truthreport"]
        
        for name in possible_names:
            if name in collections:
                count = db[name].count_documents({})
                print(f"Collection '{name}': {count} documents")
                if count > 0:
                    doc = db[name].find_one(sort=[("_id", -1)])
                    print(f"  Latest Doc in '{name}': {doc.get('title', 'No Title')}")
            else:
                print(f"Collection '{name}': NOT FOUND")

    except Exception as e:
        print(f"Mongo Check Error: {e}")

if __name__ == "__main__":
    diagnose_reports()
