from newschecker.models import NewsHistory
from bson import ObjectId

test_id = "699949aabde20d8a36d7922d3"
print(f"Testing ID: {test_id}")
print(f"Total records: {NewsHistory.objects.count()}")

print("\nRecent IDs:")
for r in NewsHistory.objects.all().order_by('-created_at')[:5]:
    print(f"  {r.id} ({type(r.id).__name__})")

print(f"\nTrying to fetch {test_id}...")
try:
    entry = NewsHistory.objects.get(pk=ObjectId(test_id))
    print(f"SUCCESS! Found: {entry.result}")
except Exception as e:
    print(f"FAILED: {e}")
