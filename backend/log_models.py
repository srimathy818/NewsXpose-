import google.generativeai as genai

genai.configure(api_key="AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q")
with open("available_models.txt", "w") as f:
    try:
        for m in genai.list_models():
            f.write(f"{m.name}\n")
    except Exception as e:
        f.write(f"ERROR: {e}\n")
