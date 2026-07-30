import urllib.request
import urllib.error
import urllib.parse
from pathlib import Path

# Create a valid tiny 1x1 image (GIF)
tiny_gif = b'GIF89a\x01\x00\x01\x00\x80\x00\x00\x00\x00\x00\xff\xff\xff!\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01\x00\x00\x02\x01D\x00;'

url = 'https://ecosort-bi0u.onrender.com/predict'
boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
body = (
    b'--' + boundary.encode() + b'\r\n'
    b'Content-Disposition: form-data; name="image"; filename="test.gif"\r\n'
    b'Content-Type: image/gif\r\n\r\n' +
    tiny_gif + b'\r\n'
    b'--' + boundary.encode() + b'--\r\n'
)

req = urllib.request.Request(url, data=body, headers={'Content-Type': f'multipart/form-data; boundary={boundary}'})

try:
    response = urllib.request.urlopen(req)
    print("Success:", response.read())
except urllib.error.HTTPError as e:
    print("HTTP Error:", e.code)
    print(e.read())
except Exception as e:
    print("Other Error:", e)
