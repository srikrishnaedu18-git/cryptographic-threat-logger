import requests

url = "http://localhost:3000/api/login"
usernames = ["admin", "user", "test"]
passwords = ["123", "pass123", "admin123", "letmein", "password"]

for u in usernames:
    for p in passwords:
        response = requests.post(url, json={"username": u, "password": p})
        print(f"Trying {u}:{p} → {response.status_code}")
