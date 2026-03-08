
import os
import django
import json
from django.conf import settings
from django.test import RequestFactory

# Setup Django Environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
django.setup()

from newschecker.views import get_truth_reports

def test_api():
    factory = RequestFactory()
    request = factory.get('/api/truth-report/list/?sort=recent&category=all')
    from django.contrib.auth.models import AnonymousUser
    request.user = AnonymousUser()
    
    response = get_truth_reports(request)
    print(f"Status Code: {response.status_code}")
    
    content = json.loads(response.content.decode('utf-8'))
    if 'reports' in content:
        print(f"Reports Found: {len(content['reports'])}")
        for r in content['reports'][:3]:
            print(f"- {r['title']} (ID: {r['id']}, Date: {r['date']})")
    else:
        print("Error/No Reports Key:", content)

if __name__ == "__main__":
    test_api()
