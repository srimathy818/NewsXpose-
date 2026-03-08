import os
import django
import sys

# Setup Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User

def fix_admin():
    target_email = "admin@example.com"
    target_password = "admin123"
    
    print("--- Fixing Admin Account ---")

    # 1. Remove the incorrect 'admin' username entry if it exists (from previous attempt)
    try:
        old_user = User.objects.get(username="admin")
        print("Found user with username='admin'. Deleting it to avoid conflicts...")
        old_user.delete()
    except User.DoesNotExist:
        print("No user with username='admin' found (Good).")

    # 2. Create or Update the correct admin user where username == email
    # Because views.py uses authenticate(username=email, ...)
    try:
        user = User.objects.get(username=target_email)
        print(f"User '{target_email}' exists. Updating privileges and password...")
        user.set_password(target_password)
        user.email = target_email
        user.is_staff = True
        user.is_superuser = True
        user.save()
        print("✅ Account updated.")
    except User.DoesNotExist:
        print(f"Creating new superuser with username='{target_email}'...")
        # IMPORTANT: Setting username to the email address
        User.objects.create_superuser(username=target_email, email=target_email, password=target_password)
        print("✅ Account created.")

    print("\n---------------------------------------------------")
    print(f"👉 LOGIN EMAIL:    {target_email}")
    print(f"👉 LOGIN PASSWORD: {target_password}")
    print("---------------------------------------------------")

if __name__ == "__main__":
    fix_admin()
