import os
import django
import sys

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'newschecker.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from newschecker.models import NewsHistory
from bson import ObjectId

print("=" * 60)
print("VERIFICATION DATABASE TEST")
print("=" * 60)

# Test ID from the screenshot
test_id = "699949aabde20d8a36d7922d3"

print(f"\n🔍 Testing verification ID: {test_id}")
print("-" * 60)

# Check total records
try:
    total = NewsHistory.objects.count()
    print(f"\n✓ Total records in database: {total}")
except Exception as e:
    print(f"\n❌ Error counting records: {e}")
    total = 0

if total > 0:
    print("\n📋 Recent 10 records:")
    print("-" * 60)
    try:
        recent = NewsHistory.objects.all().order_by('-created_at')[:10]
        for i, r in enumerate(recent, 1):
            print(f"\n{i}. ID: {r.id}")
            print(f"   Type: {type(r.id).__name__}")
            print(f"   Result: {r.result}")
            print(f"   Type: {r.type}")
            print(f"   Created: {r.created_at}")
    except Exception as e:
        print(f"❌ Error fetching recent records: {e}")

# Try to fetch the specific ID
print(f"\n\n🎯 Attempting to fetch ID: {test_id}")
print("-" * 60)

# Try 1: As string
try:
    entry = NewsHistory.objects.get(pk=test_id)
    print(f"✓ SUCCESS with string ID!")
    print(f"  Result: {entry.result}")
    print(f"  Text: {entry.text[:100]}...")
except Exception as e:
    print(f"❌ Failed with string ID: {type(e).__name__}: {e}")

# Try 2: As ObjectId
try:
    obj_id = ObjectId(test_id)
    entry = NewsHistory.objects.get(pk=obj_id)
    print(f"✓ SUCCESS with ObjectId!")
    print(f"  Result: {entry.result}")
    print(f"  Text: {entry.text[:100]}...")
except Exception as e:
    print(f"❌ Failed with ObjectId: {type(e).__name__}: {e}")

# Try 3: Using _id field directly
try:
    entry = NewsHistory.objects.get(_id=ObjectId(test_id))
    print(f"✓ SUCCESS with _id field!")
    print(f"  Result: {entry.result}")
    print(f"  Text: {entry.text[:100]}...")
except Exception as e:
    print(f"❌ Failed with _id field: {type(e).__name__}: {e}")

print("\n" + "=" * 60)
