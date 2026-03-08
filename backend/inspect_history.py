import os
import django
import sys

# Setup Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import NewsHistory, User

def inspect_history():
    count = NewsHistory.objects.count()
    print(f"Total NewsHistory records: {count}")
    
    if count > 0:
        print("\nLatest 5 records:")
        for h in NewsHistory.objects.all().order_by('-created_at')[:5]:
            user_str = h.user.email if h.user else "Anonymous"
            print(f"- [{h.created_at}] User: {user_str} | Result: {h.result} | Text: {h.text[:30]}...")
    else:
        print("No history found.")

if __name__ == "__main__":
    inspect_history()
