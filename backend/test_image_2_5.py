import google.generativeai as genai
from PIL import Image
import os

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

try:
    # Create a tiny dummy image for testing
    img = Image.new('RGB', (100, 100), color = 'red')
    img.save('test_img.png')
    
    model = genai.GenerativeModel('gemini-flash-latest')
    response = model.generate_content(["Describe this image", Image.open('test_img.png')])
    print("SUCCESS with gemini-flash-latest IMAGE")
    print(response.text)
except Exception as e:
    print(f"FAILED: {e}")
finally:
    if os.path.exists('test_img.png'):
        os.remove('test_img.png')
