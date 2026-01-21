from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import numpy as np
import tensorflow as tf
import json
import os
import traceback
import tensorflow.keras.applications.efficientnet as efficientnet

app = Flask(__name__)
CORS(app)

ROOT_DIR = os.getcwd()
MODEL_PATH = os.path.join(ROOT_DIR, "model", "plant_disease_recog_model_pwp.keras")
DISEASE_INFO_PATH = os.path.join(ROOT_DIR, "disease_info.json")
CLASS_INDICES_PATH = os.path.join(ROOT_DIR, "model", "class_indices.json")

print("🔄 Starting server and loading resources...")

# --- 1. Load Model ---
model = None
try:
    tf.config.run_functions_eagerly(False)
    model = tf.keras.models.load_model(MODEL_PATH)
    print(f"✅ Model loaded successfully from: {MODEL_PATH}")
except Exception as e:
    print(f"❌ Error loading model: {e}")

# --- 2. Load Class Indices ---
CLASS_INDICES = {}
try:
    with open(CLASS_INDICES_PATH, "r") as f:
        CLASS_INDICES = json.load(f)
    print(f"✅ Class indices loaded successfully from: {CLASS_INDICES_PATH}")
except Exception as e:
    print(f"❌ Error loading class indices: {e}")

# --- 3. Load and restructure DISEASE_INFO ---
RESTRUCTURED_DISEASE_INFO = {}
try:
    with open(DISEASE_INFO_PATH, "r") as f:
        disease_list = json.load(f)
        for item in disease_list:
            RESTRUCTURED_DISEASE_INFO[item["name"]] = item
    print(f"✅ Disease info loaded and restructured successfully from: {DISEASE_INFO_PATH}")
except Exception as e:
    print(f"❌ Error loading and restructuring disease info: {e}")

# ----------------------------------------------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    if model is None or not CLASS_INDICES or not RESTRUCTURED_DISEASE_INFO:
        return jsonify({"error": "Server initialization failed. Model or data is missing."}), 500

    try:
        if "image" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["image"]

        # --- IMAGE PREPARATION ---
        img = Image.open(file.stream).convert("RGB")
        img = img.resize((160, 160))
        img_array = np.expand_dims(np.array(img, dtype=np.float32), axis=0)

        # EfficientNet preprocessing
        processed_img_array = efficientnet.preprocess_input(img_array)

        # --- PREDICTION ---
        raw_preds = model.predict(processed_img_array)
        probabilities = tf.nn.softmax(raw_preds).numpy()

        # print(f"Raw predictions: {raw_preds}")
        # print(f"Probabilities: {probabilities}")

        predicted_class_index = int(np.argmax(probabilities, axis=1)[0])
        predicted_class_key = str(predicted_class_index)
        confidence = round(float(probabilities[0][predicted_class_index]) * 1000, 2)

        print(f"Confidence: {confidence}")

        # --- CLASS LOOKUP ---
        if predicted_class_key not in CLASS_INDICES:
            return jsonify({"error": f"Predicted index {predicted_class_index} not found in map."}), 500

        raw_disease_name = CLASS_INDICES[predicted_class_key]
        disease_name = raw_disease_name.replace("___", " ").replace("_", " ").title()

        if raw_disease_name not in RESTRUCTURED_DISEASE_INFO:
            return jsonify({"error": f"Disease details for '{raw_disease_name}' not found."}), 500

        disease_data = RESTRUCTURED_DISEASE_INFO[raw_disease_name]

        # --- HANDLE HEALTHY OR BACKGROUND CASES ---
        if "healthy" in raw_disease_name.lower() or "background" in raw_disease_name.lower():
            confidence_display = "--"
        else:
            confidence_display = confidence

        # --- RESPONSE ---
        return jsonify({
            "disease": disease_name,
            "symptoms": disease_data.get("symptoms", "Symptoms not available."),
            "cause": disease_data["cause"],
            "cure": disease_data["cure"],
            "confidence": confidence_display
        })

    except Exception as e:
        print(f"❌ Error during prediction:")
        traceback.print_exc()
        return jsonify({
            "error": "Prediction failed due to an unexpected error.",
            "details": str(e)
        }), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
