import google.generativeai as genai
import os

API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=API_KEY)

try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("test")
    print("SUCCESS")
    print(response.text)
except Exception as e:
    print("ERROR")
    print(e)
