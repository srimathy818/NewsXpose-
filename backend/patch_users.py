from pymongo import MongoClient

try:
    client = MongoClient('mongodb://localhost:27017/', serverSelectionTimeoutMS=3000)
    db = client['newschecker_db']
    users = db['auth_user'].find()
    
    max_id = 0
    missing_docs = []
    
    for u in users:
        val = u.get('id', 0)
        # Ensure val is considered if it's an int (Djongo needs int ids)
        if isinstance(val, int) and val > max_id:
            max_id = val
            
        if 'id' not in u or not isinstance(u['id'], int):
            missing_docs.append(u)
            
    print(f"Max known integer ID: {max_id}, Missing or invalid ids: {len(missing_docs)}")
    
    for u in missing_docs:
        max_id += 1
        db['auth_user'].update_one({'_id': u['_id']}, {'$set': {'id': max_id}})
        print(f"Patched user {u.get('username', 'UNKNOWN')} with new integer id {max_id}")
        
    print("Patching complete.")

except Exception as e:
    import traceback
    traceback.print_exc()
