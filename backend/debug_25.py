import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=GEMINI_API_KEY)

model_name = 'models/gemini-2.5-flash'
model = genai.GenerativeModel(model_name)

text = "Ram Nath Kovind is the current Prime Minister of India."
prompt = "Analyze this news in exactly 5 sentences. End every sentence with a period."

print(f"Testing with {model_name}...")
try:
    response = model.generate_content(prompt, generation_config={"max_output_tokens": 1024, "temperature": 0.1})
    with open("debug_25.txt", "w", encoding="utf-8") as f:
        f.write(f"Model: {model_name}\n")
        f.write(f"Finish Reason: {response.candidates[0].finish_reason}\n")
        f.write(f"Text: {response.text}\n")
    print("Done")
except Exception as e:
    print(f"FAILED: {e}")
