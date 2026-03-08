"""
create_admin_remote.py
──────────────────────
Creates (or resets) the admin user in the REMOTE vienstereoptic.com MongoDB.
Connects directly — bypasses the local/remote fallback in settings.py.

Run with:
    .\\venv311\\Scripts\\python.exe create_admin_remote.py
"""

import os
import sys
import django
from dotenv import load_dotenv

# ── Load .env so SECRET_KEY etc. are available ────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, '.env'))

# ── Force REMOTE URI before Django settings load ──────────────────────────────
REMOTE_URI = os.getenv(
    'MONGO_URI',
    'mongodb://root:Vien*$2000@vienstereoptic.com:27017/?authSource=admin'
)
os.environ['MONGO_LOCAL_URI'] = REMOTE_URI   # trick: point "local" to remote too
                                              # so fallback also lands on remote

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')

# ── Test raw connection first ─────────────────────────────────────────────────
print(f"\n[1/3] Testing raw connection to vienstereoptic.com:27017 ...")
try:
    from pymongo import MongoClient
    client = MongoClient(REMOTE_URI, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    client.close()
    print("      ✅ Remote MongoDB is reachable!\n")
except Exception as e:
    print(f"      ❌ Cannot reach remote MongoDB: {e}")
    print("\n      The remote server is currently unreachable from your machine.")
    print("      Please ensure vienstereoptic.com:27017 is online and accessible.")
    sys.exit(1)

# ── Setup Django ──────────────────────────────────────────────────────────────
print("[2/3] Setting up Django with REMOTE MongoDB ...")
django.setup()
print("      ✅ Django ready.\n")

# ── Create / Reset admin user ─────────────────────────────────────────────────
print("[3/3] Creating admin user in REMOTE MongoDB ...")
from django.contrib.auth.models import User

USERNAME = 'admin@newsxpose.com'
EMAIL    = 'admin@newsxpose.com'
PASSWORD = 'admin_password_123'

try:
    if User.objects.filter(username=USERNAME).exists():
        u = User.objects.get(username=USERNAME)
        u.set_password(PASSWORD)
        u.is_superuser = True
        u.is_staff     = True
        u.is_active    = True
        u.save()
        print(f"      ✅ Updated existing user: {USERNAME}")
    else:
        User.objects.create_superuser(
            username=USERNAME,
            email=EMAIL,
            password=PASSWORD
        )
        print(f"      ✅ Created new superuser: {USERNAME}")

    print(f"\n{'='*55}")
    print(f"  Admin user is ready in REMOTE MongoDB!")
    print(f"  Email    : {EMAIL}")
    print(f"  Password : {PASSWORD}")
    print(f"  Database : vienstereoptic.com → newsxpose")
    print(f"{'='*55}\n")

except Exception as e:
    print(f"      ❌ Failed to create user: {e}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
