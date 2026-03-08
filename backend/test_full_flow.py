import requests
import json

# Test the analyze endpoint
print("=" * 60)
print("TESTING NEWS ANALYSIS AND VERIFICATION")
print("=" * 60)

# 1. Analyze news
print("\n1. Analyzing news...")
analyze_url = "http://localhost:8000/api/analyze/"
payload = {
    "mode": "text",
    "content": "Breaking: Scientists discover water on Mars"
}

try:
    response = requests.post(analyze_url, json=payload)
    print(f"   Status: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"   Response: {json.dumps(data, indent=2)}")
        
        verification_id = data.get('id')
        if verification_id:
            print(f"\n✓ Got verification ID: {verification_id}")
            
            # 2. Try to verify
            print(f"\n2. Testing verification endpoint...")
            verify_url = f"http://localhost:8000/api/verify/{verification_id}/"
            verify_response = requests.get(verify_url)
            print(f"   Status: {verify_response.status_code}")
            print(f"   Response: {verify_response.text}")
            
            if verify_response.status_code == 200:
                print("\n✅ SUCCESS! Verification is working!")
            else:
                print("\n❌ FAILED! Verification endpoint returned error")
        else:
            print("\n❌ No verification ID in response!")
    else:
        print(f"   Error: {response.text}")
        
except Exception as e:
    print(f"\n❌ Error: {e}")
    import traceback
    traceback.print_exc()

print("\n" + "=" * 60)
