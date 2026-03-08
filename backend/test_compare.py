
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User
from newschecker.models import TruthReport, NewsHistory

try:
    print("Attempting to create TruthReport entry...")
    user = User.objects.first()
    r = TruthReport.objects.create(
        user=user,
        title="Test Report",
        explanation="Test explanation",
        category="other",
        ai_prediction="Real News",
        explanation_status="Correct"
    )
    print(f"Success! Created TruthReport with ID: {r.id}")
except Exception as e:
    print(f"FAILED to create TruthReport: {e}")
    import traceback
    traceback.print_exc()

print("\n--- Current Counts ---")
print(f"NewsHistory: {NewsHistory.objects.count()}")
print(f"TruthReport: {TruthReport.objects.count()}")
