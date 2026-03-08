import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User
from newschecker.models import NewsHistory

def analyze_history():
    print("--- User Statistics ---")
    users = User.objects.all()
    for u in users:
        count = NewsHistory.objects.filter(user=u).count()
        print(f"User: {u.username} (ID: {u.id}) - Checks: {count}")
    
    none_count = NewsHistory.objects.filter(user__isnull=True).count()
    print(f"Anonymous (User=None) - Checks: {none_count}")
    
    print("\n--- Last 5 entries ---")
    last_5 = NewsHistory.objects.order_by('-created_at')[:5]
    for entry in last_5:
        username = entry.user.username if entry.user else "Anonymous"
        print(f"[{entry.created_at}] {username}: {entry.text[:50]}... ({entry.result})")

if __name__ == "__main__":
    analyze_history()
