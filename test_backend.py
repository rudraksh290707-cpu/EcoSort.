import urllib.request
import urllib.error

url = 'https://ecosort-bi0u.onrender.com/predict'
data = b'--boundary\r\nContent-Disposition: form-data; name="image"; filename="test.jpg"\r\nContent-Type: image/jpeg\r\n\r\nfake\r\n--boundary--\r\n'
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'multipart/form-data; boundary=boundary'})

try:
    response = urllib.request.urlopen(req)
    print("Success:", response.read())
except urllib.error.HTTPError as e:
    print("HTTP Error:", e.code)
    print(e.read())
except Exception as e:
    print("Other Error:", e)
