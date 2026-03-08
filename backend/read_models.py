with open("models_list_detailed.txt", "rb") as f:
    content = f.read().decode('utf-16le', errors='ignore')
    print(content)
