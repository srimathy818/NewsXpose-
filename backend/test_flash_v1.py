import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("test")
    print(f"SUCCESS: {response.text}")
except Exception as e:
    print(f"FAILED: {e}")
