
import os
import django
from django.conf import settings

# Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User

def reset_admin_password():
    email = "admin@newsxpose.com"
    password = "admin_password_123"
    
    try:
        user, created = User.objects.get_or_create(email=email, defaults={'username': email})
        user.set_password(password)
        user.is_staff = True
        user.is_superuser = True
        user.is_active = True
        user.save()
        
        print(f"Successfully configured admin user:")
        print(f"Email: {email}")
        print(f"Password: {password}")
        print(f"Is Staff: {user.is_staff}")
        
    except Exception as e:
        print(f"Error resetting password: {e}")

if __name__ == "__main__":
    reset_admin_password()
