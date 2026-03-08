import google.generativeai as genai

keys = [
    "AIzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q", # Both l
    "AlzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q", # Starts with Al
    "AIzaSyB19781xoITFZ8yP0glPWazGW6aXumAG6Q", # First ambiguous is I
    "AIzaSyB19781xolTFZ8yP0g1PWazGW6aXumAG6Q", # Second ambiguous is 1
]

for k in keys:
    print(f"Testing: {k}")
    genai.configure(api_key=k)
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content("test")
        print(f"SUCCESS: {k}")
        break
    except Exception as e:
        print(f"FAILED: {e}")
