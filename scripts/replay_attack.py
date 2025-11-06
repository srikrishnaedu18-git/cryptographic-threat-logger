import requests

url = "http://localhost:3000/api/secure-data"
token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4iLCJpYXQiOjE3NjIyNTE2OTIsImV4cCI6MTc2MjI1NTI5Mn0.0SgpTRDJjLwjwk85rNMeATY_EbG_bkW-zmOD4m6jfAo"

for i in range(5):
    response = requests.post(url, json={"token": token})
    print(f"Replay #{i+1} → {response.status_code}")
