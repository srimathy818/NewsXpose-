"""
diagnose_remote.py — Full diagnostic for vienstereoptic.com:27017
Run: .\\venv311\\Scripts\\python.exe diagnose_remote.py
"""
import socket
import os
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

REMOTE_URI = os.getenv('MONGO_URI', 'mongodb://root:Vien*$2000@vienstereoptic.com:27017/?authSource=admin')
HOST = 'vienstereoptic.com'
PORT = 27017

print("=" * 60)
print("  REMOTE MONGODB DIAGNOSTIC")
print("=" * 60)

# ── Step 1: DNS Resolution ────────────────────────────────────
print("\n[1] DNS Resolution ...")
try:
    ip = socket.gethostbyname(HOST)
    print(f"    ✅ {HOST} → {ip}")
except Exception as e:
    print(f"    ❌ DNS failed: {e}")
    ip = None

# ── Step 2: TCP Port Check ────────────────────────────────────
print(f"\n[2] TCP Port {PORT} check (2s timeout) ...")
try:
    s = socket.create_connection((HOST, PORT), timeout=2)
    s.close()
    print(f"    ✅ Port {PORT} is OPEN")
    tcp_ok = True
except Exception as e:
    print(f"    ❌ Port {PORT} is CLOSED or unreachable: {e}")
    tcp_ok = False

# ── Step 3: PyMongo Ping with various timeouts ────────────────
print(f"\n[3] MongoDB Ping attempts ...")
from pymongo import MongoClient

for timeout in [3000, 5000, 8000]:
    try:
        client = MongoClient(REMOTE_URI, serverSelectionTimeoutMS=timeout)
        result = client.admin.command('ping')
        client.close()
        print(f"    ✅ Ping OK with {timeout}ms timeout! Result: {result}")
        break
    except Exception as e:
        print(f"    ❌ Timeout={timeout}ms → {type(e).__name__}: {str(e)[:120]}")

# ── Step 4: Try without authSource ───────────────────────────
print(f"\n[4] Try without authSource param ...")
try:
    uri_no_auth = f"mongodb://root:Vien*$2000@{HOST}:{PORT}/"
    client = MongoClient(uri_no_auth, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    client.close()
    print(f"    ✅ Works WITHOUT authSource!")
except Exception as e:
    print(f"    ❌ {type(e).__name__}: {str(e)[:120]}")

# ── Step 5: Try listing databases ────────────────────────────
print(f"\n[5] Try listing databases on remote ...")
try:
    client = MongoClient(REMOTE_URI, serverSelectionTimeoutMS=5000)
    dbs = client.list_database_names()
    client.close()
    print(f"    ✅ Databases found: {dbs}")
except Exception as e:
    print(f"    ❌ {type(e).__name__}: {str(e)[:120]}")

# ── Step 6: Check newsxpose DB specifically ───────────────────
print(f"\n[6] Try accessing 'newsxpose' database ...")
try:
    client = MongoClient(REMOTE_URI, serverSelectionTimeoutMS=5000)
    db = client['newsxpose']
    collections = db.list_collection_names()
    users_count = db['auth_user'].count_documents({})
    history_count = db['newschecker_newshistory'].count_documents({})
    client.close()
    print(f"    ✅ Collections: {collections}")
    print(f"    ✅ Users (auth_user): {users_count}")
    print(f"    ✅ News History: {history_count}")
except Exception as e:
    print(f"    ❌ {type(e).__name__}: {str(e)[:120]}")

print("\n" + "=" * 60)
print("  DIAGNOSTIC COMPLETE")
print("=" * 60)
