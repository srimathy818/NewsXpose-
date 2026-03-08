import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import NewsHistory
from django.contrib.auth.models import User

def test_save():
    try:
        user = User.objects.first()
        print(f"Using user: {user}")
        
        history = NewsHistory.objects.create(
            user=user,
            text="Manually created test news for MongoDB storage",
            result="Real News",
            detailed_analysis="This is a manual test.",
            type="text"
        )
        print(f"Successfully saved NewsHistory with ID: {history.id}")
        
        # Verify it's in the DB
        count = NewsHistory.objects.filter(text="Manually created test news for MongoDB storage").count()
        print(f"Count in DB: {count}")
        
    except Exception as e:
        print(f"Error during save: {e}")

if __name__ == "__main__":
    test_save()
