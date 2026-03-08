from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model = joblib.load(os.path.join(BASE_DIR, "../ml/fake_model.pkl"))
vectorizer = joblib.load(os.path.join(BASE_DIR, "../ml/vectorizer.pkl"))

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    text = data.get("news", "")

    vec = vectorizer.transform([text])
    result = model.predict(vec)[0]

    return jsonify({
        "prediction": "Real News" if result == 1 else "Fake News"
    })

if __name__ == "__main__":
    app.run(debug=True)
