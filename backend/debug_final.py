import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=GEMINI_API_KEY)

# Trying a newer model that might have more modern defaults/limits
model_name = 'models/gemini-2.0-flash-lite'
model = genai.GenerativeModel(model_name)

text = "Ram Nath Kovind is the current Prime Minister of India. (This is false, he was President)."
prompt = (
    f"Analyze why this is fake in exactly 5 complete sentences. "
    f"COMPLETION MANDATE: YOU MUST FINISH THE ENTIRE EXPLANATION. END WITH A PERIOD. "
    f"Content: {text}"
)

print(f"Testing with {model_name}...")
try:
    # Explicit config in a dictionary
    config = {
        "max_output_tokens": 1024,
        "temperature": 0.1
    }
    response = model.generate_content(prompt, generation_config=config)
    
    with open("debug_final_check.txt", "w", encoding="utf-8") as f:
        f.write(f"Model: {model_name}\n")
        f.write(f"Finish Reason: {response.candidates[0].finish_reason}\n")
        f.write(f"Text: {response.text}\n")
    print("Done. Check debug_final_check.txt")
except Exception as e:
    print(f"FAILED: {e}")
