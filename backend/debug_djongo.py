import traceback
import django
import os

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from django.contrib.auth.models import User

try:
    print(bool(User.objects.filter(email='virat@gmail.com').exists()))
except Exception as e:
    with open('djongo_error_trace.txt', 'w') as f:
        f.write(traceback.format_exc())
