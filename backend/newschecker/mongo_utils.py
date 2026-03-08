
import pymongo
import os

# ── Use the SAME resolved URI that settings.py already chose ──────────────────
# settings.py runs _resolve_mongo_uri() at startup (remote → local fallback).
# We import it here so mongo_utils always talks to THE SAME database as ORM.
def _get_resolved_uri():
    try:
        from django.conf import settings
        uri = getattr(settings, 'MONGO_URI_RESOLVED', None)
        if uri:
            return uri
    except Exception:
        pass
    # Fallback chain if settings not ready yet
    return os.getenv('MONGO_URI', os.getenv('MONGO_LOCAL_URI', 'mongodb://localhost:27017/'))

def _get_resolved_db_name():
    try:
        from django.conf import settings
        db_name = getattr(settings, 'MONGO_DB_NAME', None)
        if db_name:
            return db_name
    except Exception:
        pass
    # Fallback to local name if settings fail
    return 'newschecker_db'

_URI = _get_resolved_uri()
_DB_NAME = _get_resolved_db_name()

try:
    client = pymongo.MongoClient(_URI, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    db = client[_DB_NAME]
    history_collection = db["news_history"]
    print(f"[OK] mongo_utils connected → {_URI[:50]}... (DB: {_DB_NAME})")
except Exception as e:
    print(f"[WARN] mongo_utils could not connect: {e}")
    client = None
    db = None
    history_collection = None

def get_db_handle():
    return db

def get_history_collection():
    return history_collection
