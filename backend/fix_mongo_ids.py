import pymongo

client = pymongo.MongoClient('mongodb://root:Vien*$2000@vienstereoptic.com:27017/?authSource=admin')
db = client['newsxpose']

def fix_collection_ids(collection_name):
    # Find max 'id'
    max_doc = db[collection_name].find_one(sort=[("id", -1)])
    current_id = max_doc.get('id', 0) if max_doc and 'id' in max_doc else 0

    docs_to_update = db[collection_name].find({"id": {"$exists": False}})
    
    count = 0
    for doc in docs_to_update:
        current_id += 1
        db[collection_name].update_one({"_id": doc["_id"]}, {"$set": {"id": current_id}})
        count += 1
    
    print(f"Fixed {count} documents in {collection_name}")

if __name__ == '__main__':
    fix_collection_ids('auth_user')
    fix_collection_ids('news_history')
    fix_collection_ids('truth_reports')
    fix_collection_ids('django_session')

print("All done!")
