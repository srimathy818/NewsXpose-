import google.generativeai as genai

genai.configure(api_key="AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q")
output_path = r"d:\final\backend\available_models.txt"
with open(output_path, "w") as f:
    try:
        for m in genai.list_models():
            f.write(f"{m.name}\n")
    except Exception as e:
        f.write(f"ERROR: {e}\n")
print(f"File written to {output_path}")
