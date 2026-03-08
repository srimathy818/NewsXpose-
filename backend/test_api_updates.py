import requests

def test_api():
    url = "http://localhost:8000/api/infoshield/updates/"
    try:
        res = requests.get(url)
        print(f"Status: {res.status_code}")
        data = res.json()
        print(f"Updates count: {len(data.get('updates', []))}")
        if data.get('updates'):
            print(f"First title: {data['updates'][0]['title']}")
        if data.get('error'):
            print(f"Error: {data['error']}")
    except Exception as e:
        print(f"Request failed: {e}")

if __name__ == "__main__":
    test_api()
