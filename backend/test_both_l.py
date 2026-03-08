import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q"
print(f"Testing key: {key}")
genai.configure(api_key=key)
try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("test")
    print(f"SUCCESS")
    print(response.text)
except Exception as e:
    print(f"ERROR: {e}")
