import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=GEMINI_API_KEY)

print("Models:")
for m in genai.list_models():
    print(f"Name: {m.name}, Supported: {m.supported_generation_methods}")
