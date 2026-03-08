import requests
import json

def test_analyze_api():
    url = "http://127.0.0.1:8000/api/analyze/"
    payload = {
        "mode": "text",
        "content": "Automated test for MongoDB storage at " + str(hash("test"))
    }
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(url, json=payload)
        print("Status Code:", response.status_code)
        print("Response:", response.json())
        
        # Now check if it's in the DB
        import os
        import django
        os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend_project.settings')
        django.setup()
        from newschecker.models import NewsHistory
        
        last_entry = NewsHistory.objects.order_by('-created_at').first()
        print(f"Last entry in DB: {last_entry.text}")
        if last_entry.text == payload["content"]:
            print("SUCCESS: Stored in MongoDB!")
        else:
            print("FAILURE: Not stored or different entry found.")
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_analyze_api()
