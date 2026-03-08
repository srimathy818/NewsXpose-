import google.generativeai as genai

variations = [
    "AIzaSyB19781xoITFZ8yP0gIPWazGW6aXumAG6Q", # My previous attempt
    "AIzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q", # With lowercase l
    "AlzaSyB19781xolTFZ8yP0glPWazGW6aXumAG6Q", # All l's
]

for key in variations:
    print(f"Testing key: {key}")
    genai.configure(api_key=key)
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        response = model.generate_content("test")
        print(f"SUCCESS for {key}")
        break
    except Exception as e:
        print(f"FAILED for {key}: {e}")
