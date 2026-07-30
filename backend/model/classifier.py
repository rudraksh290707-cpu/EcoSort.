import os
os.environ["CUDA_VISIBLE_DEVICES"] = "-1"
import tensorflow as tf
tf.config.threading.set_inter_op_parallelism_threads(1)
tf.config.threading.set_intra_op_parallelism_threads(1)
from tensorflow.keras.applications.mobilenet_v2 import ( # type: ignore
    MobileNetV2,
    preprocess_input,
    decode_predictions
)

from tensorflow.keras.preprocessing import image # type: ignore

import numpy as np


# Waste category mapping
WASTE_MAPPING = {

    "water_bottle": {
        "category": "Recyclable Waste",
        "bin": "Blue Bin"
    },

    "pop_bottle": {
        "category": "Recyclable Waste",
        "bin": "Blue Bin"
    },

    "water_jug": {
        "category": "Recyclable Waste",
        "bin": "Blue Bin"
    },

    "banana": {
        "category": "Organic Waste",
        "bin": "Green Bin"
    },

    "apple": {
        "category": "Organic Waste",
        "bin": "Green Bin"
    },

    "orange": {
        "category": "Organic Waste",
        "bin": "Green Bin"
    },

    "battery": {
        "category": "Hazardous Waste",
        "bin": "Red Bin"
    }
}


# Load pretrained MobileNetV2 model
model = MobileNetV2(weights="imagenet")


def predict_image(img_path):

    # Load image and resize for MobileNetV2
    img = image.load_img(
        img_path,
        target_size=(224, 224)
    )


    # Convert image to array
    img_array = image.img_to_array(img)


    # Add batch dimension
    img_array = np.expand_dims(
        img_array,
        axis=0
    )


    # Preprocess image
    img_array = preprocess_input(img_array)


    # Get predictions
    predictions = model.predict(img_array)

    # Decode predictions
    results = decode_predictions(
        predictions,
        top=3
    )[0]


    output = []


    for _, label, confidence in results:

        # Find waste category
        waste_info = WASTE_MAPPING.get(
            label,
            {
                "category": "Unknown Waste",
                "bin": "Check Manually"
            }
        )


        output.append({

            "object": label,

            "confidence": round(
                float(confidence),
                3
            ),

            "category": waste_info["category"],

            "recommended_bin": waste_info["bin"]

        })


    return output