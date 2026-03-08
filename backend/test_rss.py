import requests
import xml.etree.ElementTree as ET

def test_rss():
    rss_url = "https://news.google.com/rss/search?q=government+schemes+india+education+announcement+when:1d&hl=en-IN&gl=IN&ceid=IN:en"
    try:
        response = requests.get(rss_url, timeout=5)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            root = ET.fromstring(response.content)
            items = root.findall(".//item")
            print(f"Found {len(items)} items")
            for item in items[:2]:
                print(f"Title: {item.find('title').text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_rss()
