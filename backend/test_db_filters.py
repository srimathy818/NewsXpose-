import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.models import InfoShieldUpdate

def test_filter():
    try:
        tn_count = InfoShieldUpdate.objects.filter(region__icontains="Tamil Nadu").count()
        scheme_count = InfoShieldUpdate.objects.filter(category__icontains="Government Scheme").count()
        both_count = InfoShieldUpdate.objects.filter(region__icontains="Tamil Nadu", category__icontains="Government Scheme").count()
        
        print(f"Tamil Nadu: {tn_count}")
        print(f"Govt Scheme: {scheme_count}")
        print(f"Both: {both_count}")
    except Exception as e:
        print(f"Filter Error: {e}")

if __name__ == "__main__":
    test_filter()
