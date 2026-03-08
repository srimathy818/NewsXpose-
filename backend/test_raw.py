import os
import sys
import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

print(f"Testing key: {key}")
try:
    model = genai.GenerativeModel('gemini-2.0-flash')
    response = model.generate_content("test")
    print("SUCCESS")
    print(response.text)
except Exception as e:
    print("ERROR")
    print(e)
