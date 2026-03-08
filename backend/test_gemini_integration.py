
import requests
import json
import sys

def test_text_analysis():
    print("Testing Text Analysis...")
    url = "http://localhost:8000/api/analyze/"
    payload = {
        "mode": "text",
        "content": "This is a test news article claiming the moon is made of cheese."
    }
    try:
        response = requests.post(url, json=payload)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")

def test_url_analysis():
    print("\nTesting URL Analysis...")
    url = "http://localhost:8000/api/analyze/"
    payload = {
        "mode": "url",
        "content": "https://www.example.com"
    }
    try:
        response = requests.post(url, json=payload)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_text_analysis()
    # test_url_analysis() 
