import google.generativeai as genai

keys = [
    "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q", # User text
    "AIzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q", # My hunch (l instead of I)
]

for key in keys:
    print(f"Testing key: {key}")
    genai.configure(api_key=key)
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content("test")
        print(f"SUCCESS for {key}")
        print(response.text)
        break
    except Exception as e:
        print(f"FAILED for {key}: {e}")
