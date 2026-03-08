import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import InfoShieldUpdate

def check_updates():
    updates = InfoShieldUpdate.objects.all()
    print(f"Total updates in DB: {updates.count()}")
    for u in updates[:5]:
        print(f"Title: {u.title}")
        print(f"Created At: {u.created_at}")
        print("-" * 20)

if __name__ == "__main__":
    check_updates()
