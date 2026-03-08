import os
import sys
import django

# Setup Django
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'newschecker.settings')
django.setup()

from newschecker.models import NewsHistory

print("=" * 50)
print("CHECKING NEWS HISTORY DATABASE")
print("=" * 50)

try:
    total = NewsHistory.objects.count()
    print(f"\n✓ Total records in database: {total}")
    
    if total > 0:
        print("\n📋 Recent 5 records:")
        print("-" * 50)
        recent = NewsHistory.objects.all().order_by('-created_at')[:5]
        for r in recent:
            print(f"  ID: {r.id}")
            print(f"  Result: {r.result}")
            print(f"  Type: {r.type}")
            print(f"  Created: {r.created_at}")
            print("-" * 50)
    else:
        print("\n⚠ No records found in database!")
        print("Please check a news item first to create a record.")
        
except Exception as e:
    print(f"\n❌ Error: {e}")
    import traceback
    traceback.print_exc()
