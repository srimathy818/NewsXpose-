
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User
from newschecker.models import NewsHistory

try:
    print("Attempting to create NewsHistory entry...")
    user = User.objects.first()
    h = NewsHistory.objects.create(
        user=user,
        text="Test entry via script",
        result="Real News",
        detailed_analysis="Testing Djongo storage",
        type="text"
    )
    print(f"Success! Created entry with ID: {h.id}")
except Exception as e:
    print(f"FAILED to create NewsHistory entry: {e}")
    # Try to see the cause
    if hasattr(e, '__cause__') and e.__cause__:
        print(f"Cause: {e.__cause__}")
    import traceback
    traceback.print_exc()

print("\n--- Verifying count ---")
try:
    print(f"Count: {NewsHistory.objects.count()}")
except Exception as e:
    print(f"Count failed: {e}")
