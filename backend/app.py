from flask import Flask, request, jsonify # type: ignore
from flask_cors import CORS # type: ignore
from model.classifier import predict_image
import os


app = Flask(__name__)
CORS(app)


UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@app.route("/")
def home():
    return "EcoSort AI Backend Running 🚀"


@app.route("/predict", methods=["POST"])
def predict():

    if "image" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        })


    image = request.files["image"]

    image_path = os.path.join(
        UPLOAD_FOLDER,
        image.filename
    )

    image.save(image_path)


    result = predict_image(image_path)


    return jsonify({
        "prediction": result
    })


if __name__ == "__main__":
    app.run(debug=True)