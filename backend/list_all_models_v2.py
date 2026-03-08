import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

print("Listing all models...")
try:
    for m in genai.list_models():
        print(f"Name: {m.name}, Methods: {m.supported_generation_methods}")
except Exception as e:
    print(f"Error: {e}")
