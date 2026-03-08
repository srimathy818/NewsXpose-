import requests

url = "http://127.0.0.1:8000/api/predict_text/"
data = {"news": "Breaking news: AI will take over the world!"}

response = requests.post(url, json=data)

print("Status Code:", response.status_code)
print("Raw Response:")
print(response.text)
