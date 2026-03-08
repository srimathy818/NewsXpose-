
import requests
import sys

try:
    response = requests.get("http://localhost:8000/api/dashboard-stats/")
    if response.status_code == 200:
        data = response.json()
        print("API Response:")
        print(data)
        if "total_checks" in data and "recent_activity" in data:
            print("Verification Successful: API returns correct structure.")
        else:
            print("Verification Failed: Missing keys in response.")
            sys.exit(1)
    else:
        print(f"Verification Failed: Status Code {response.status_code}")
        print(response.text)
        sys.exit(1)
except Exception as e:
    print(f"Verification Error: {e}")
    sys.exit(1)
