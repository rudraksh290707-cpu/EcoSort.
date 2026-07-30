import requests


url = "http://127.0.0.1:5000/predict"


image_path = "test_images/bottle.jpg"


with open(image_path, "rb") as img:

    response = requests.post(
        url,
        files={
            "image": img
        }
    )


print(response.json())