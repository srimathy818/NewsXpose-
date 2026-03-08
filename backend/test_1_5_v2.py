import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=GEMINI_API_KEY)

try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Analyze this news in exactly 4 sentences: A.P.C. Mahalaxmi College for Women achieved an A+ NAAC grade. End with a period.")
    with open("test_1_5_out.txt", "w", encoding="utf-8") as f:
        f.write(f"Finish Reason: {response.candidates[0].finish_reason}\n")
        f.write(f"Text: {response.text}\n")
except Exception as e:
    with open("test_1_5_out.txt", "w", encoding="utf-8") as f:
        f.write(f"FAILED: {e}")
