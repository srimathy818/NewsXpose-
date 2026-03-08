with open("debug_log_v6.txt", "rb") as f:
    content = f.read().decode('utf-16le', errors='ignore')
    print(content)
