import google.generativeai as genai

genai.configure(api_key="AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q")
try:
    models = [m.name for m in genai.list_models()]
    print("MODELS_BEGIN")
    for m in models:
        print(m)
    print("MODELS_END")
except Exception as e:
    print(f"ERROR: {e}")
