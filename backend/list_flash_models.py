import google.generativeai as genai

key = "AIzaSyB19781xolTFZ8yP0gIPWazGW6aXumAG6Q"
genai.configure(api_key=key)

print("Listing flash models:")
for m in genai.list_models():
    if 'flash' in m.name.lower():
        print(m.name)
