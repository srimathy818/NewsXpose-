
import subprocess
import time
import os

def start_mongo():
    print("Attempting to start MongoDB service...")
    try:
        # Try net start first
        res = subprocess.run(["net", "start", "MongoDB"], capture_output=True, text=True)
        if res.returncode == 0:
            print("Successfully started MongoDB service.")
            return True
        else:
            print(f"Failed to start service: {res.stderr}")
    except Exception as e:
        print(f"Error calling net start: {e}")

    print("\nAttempting to run mongod.exe directly...")
    # Find mongod.exe
    possible_paths = [
        r"C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe",
        r"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe",
        r"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe",
        r"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
    ]
    
    mongod_path = None
    for p in possible_paths:
        if os.path.exists(p):
            mongod_path = p
            break
            
    if not mongod_path:
        print("Could not find mongod.exe in standard locations.")
        return False
        
    print(f"Found mongod at: {mongod_path}")
    
    # Ensure data dir exists
    db_path = r"C:\data\db"
    if not os.path.exists(db_path):
        os.makedirs(db_path, exist_ok=True)
        print(f"Created {db_path}")

    # Start mongod in a way that we can detach or at least check if it stays up
    try:
        # Start as subprocess and wait a few seconds
        proc = subprocess.Popen([mongod_path, "--dbpath", db_path], 
                               stdout=subprocess.PIPE, 
                               stderr=subprocess.STDOUT,
                               text=True)
        time.sleep(5)
        if proc.poll() is None:
            print("mongod.exe started and is running in background.")
            return True
        else:
            out, _ = proc.communicate()
            print(f"mongod.exe exited immediately:\n{out}")
            return False
    except Exception as e:
        print(f"Error starting mongod: {e}")
        return False

if __name__ == "__main__":
    start_mongo()
