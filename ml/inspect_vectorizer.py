import joblib
import os

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
vectorizer_path = os.path.join(base_dir, "ml", "vectorizer.pkl")

print(f"Loading vectorizer from {vectorizer_path}...")
try:
    vectorizer = joblib.load(vectorizer_path)
    print(f"Type: {type(vectorizer)}")
    if hasattr(vectorizer, 'vocabulary_'):
        print(f"Vocab size: {len(vectorizer.vocabulary_)}")
    else:
        print("No vocabulary_ attribute found.")
        
    print(f"Params: {vectorizer.get_params()}")
except Exception as e:
    print(f"Error: {e}")
