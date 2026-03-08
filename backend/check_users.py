
import os
import django
from django.conf import settings

# Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User

def check_users():
    print("--- User Check ---")
    try:
        users = User.objects.all()
        count = users.count()
        print(f"Total Users: {count}")
        
        if count == 0:
            print("No users found in the database. You need to create a superuser.")
        else:
            for u in users:
                print(f"User: {u.username} | Email: {u.email} | Is Staff: {u.is_staff} | Is Superuser: {u.is_superuser} | Active: {u.is_active}")
                
    except Exception as e:
        print(f"Error checking users: {e}")

if __name__ == "__main__":
    check_users()
