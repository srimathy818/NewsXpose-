import os
import joblib
import pandas as pd
from sklearn.metrics import accuracy_score, classification_report

def calculate_accuracy():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    model_path = os.path.join(base_dir, "ml", "fake_model.pkl")
    vectorizer_path = os.path.join(base_dir, "ml", "vectorizer.pkl")
    dataset_path = os.path.join(base_dir, "dataset", "fake_news_dataset.csv")

    print(f"Loading model from {model_path}...")
    if not os.path.exists(model_path):
        print("Model file not found!")
        return
    model = joblib.load(model_path)

    print(f"Loading vectorizer from {vectorizer_path}...")
    if not os.path.exists(vectorizer_path):
        print("Vectorizer file not found!")
        return
    vectorizer = joblib.load(vectorizer_path)

    print(f"Loading dataset from {dataset_path}...")
    if not os.path.exists(dataset_path):
        print("Dataset file not found!")
        return
    
    # Load dataset
    try:
        df = pd.read_csv(dataset_path)
    except Exception as e:
        print(f"Error reading CSV: {e}")
        return

    # Check columns
    if 'text' not in df.columns or 'label' not in df.columns:
        print(f"Dataset missing required columns. Found: {df.columns}")
        return

    print(f"Dataset loaded: {len(df)} rows.")

    # Convert labels: 'real' -> 1, 'fake' -> 0
    # Note: We need to be careful about case sensitivity or whitespace
    df['label'] = df['label'].astype(str).str.strip().str.lower()
    
    # Filter only known labels just in case
    df = df[df['label'].isin(['real', 'fake'])]
    print(f"Rows with valid labels: {len(df)}")
    
    y_true = df['label'].map({'real': 1, 'fake': 0}).values
    X_text = df['text'].fillna("").values

    print("Vectorizing text...")
    X_vec = vectorizer.transform(X_text)

    print("Predicting...")
    y_pred = model.predict(X_vec)

    accuracy = accuracy_score(y_true, y_pred)
    print(f"\nModel Accuracy: {accuracy:.4f} ({accuracy*100:.2f}%)")
    
    print("\nClassification Report:")
    print(classification_report(y_true, y_pred, target_names=['Fake', 'Real']))

if __name__ == "__main__":
    calculate_accuracy()
