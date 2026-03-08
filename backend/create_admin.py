
import os
import django
from django.contrib.auth import get_user_model

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

User = get_user_model()
username = 'admin@newsxpose.com'
email = 'admin@newsxpose.com'
password = 'admin_password_123'

if not User.objects.filter(username=username).exists():
    User.objects.create_superuser(username=username, email=email, password=password)
    print(f"Successfully created superuser: {username}")
else:
    u = User.objects.get(username=username)
    u.set_password(password)
    u.is_superuser = True
    u.is_staff = True
    u.save()
    print(f"Updated password and permissions for existing user: {username}")
