
import requests
import json

def test_analyze():
    url = "http://127.0.0.1:8000/api/analyze/"
    payload = {
        "mode": "text",
        "content": "Final diagnostic test for MongoDB storage"
    }
    headers = {
        "Content-Type": "application/json"
    }
    
    try:
        print(f"Sending request to {url}...")
        response = requests.post(url, json=payload, timeout=30)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
        
    except Exception as e:
        print(f"Request failed: {e}")

if __name__ == "__main__":
    test_analyze()
