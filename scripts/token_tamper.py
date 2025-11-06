import requests

tampered_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4ifQ.WRONGSIGNATURE"

response = requests.post("http://localhost:3000/api/secure-data", json={"token": tampered_token})
print(f"Tampered Token → {response.status_code}")
print("Response Body:", response.text)