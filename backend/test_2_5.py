import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

try:
    # Testing flash-latest which appeared in the list
    model = genai.GenerativeModel('gemini-flash-latest')
    response = model.generate_content("test")
    print("SUCCESS with gemini-flash-latest")
    print(response.text)
except Exception as e:
    print(f"FAILED: {e}")
