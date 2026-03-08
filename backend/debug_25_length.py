import google.generativeai as genai
import os

GEMINI_API_KEY = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=GEMINI_API_KEY)

model_name = 'models/gemini-2.5-flash'
model = genai.GenerativeModel(model_name)

text = "Ram Nath Kovind, whose name is misspelled as Govind, is the current Prime Minister of India."
prompt = (
    "Analyze the following content and give a clear verdict: Real News, Fake News, or Uncertain. "
    "Provide a detailed 5-sentence explanation covering exactly what this content claims, why it is fake (Ram Nath Kovind was President, not PM), and the correct facts. "
    "COMPLETION MANDATE: YOU MUST FINISH THE ENTIRE EXPLANATION. END WITH A PERIOD. "
    f"Content: {text}"
)

print(f"Testing length with {model_name}...")
try:
    response = model.generate_content(prompt, generation_config={"max_output_tokens": 1024, "temperature": 0.1})
    with open("debug_25_length.txt", "w", encoding="utf-8") as f:
        f.write(f"Length: {len(response.text)}\n")
        f.write(f"Finish Reason: {response.candidates[0].finish_reason}\n")
        f.write(f"Text: {response.text}\n")
    print("Done")
except Exception as e:
    print(f"FAILED: {e}")
