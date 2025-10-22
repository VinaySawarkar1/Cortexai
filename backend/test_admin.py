import requests

# Test admin endpoints with authentication
login_data = {"username": "admin", "password": "admin123"}
response = requests.post("http://localhost:8000/api/admin/login", json=login_data)
token = response.json()["access_token"]
headers = {"Authorization": f"Bearer {token}"}

print("Testing admin endpoints:")
print(f"Admin users: {requests.get('http://localhost:8000/api/admin/users', headers=headers).status_code}")
print(f"Admin team: {requests.get('http://localhost:8000/api/admin/team', headers=headers).status_code}")
print(f"Admin contacts: {requests.get('http://localhost:8000/api/admin/contact-messages', headers=headers).status_code}")
print(f"Admin customers: {requests.get('http://localhost:8000/api/admin/customers', headers=headers).status_code}")
print(f"Statistics: {requests.get('http://localhost:8000/api/statistics').status_code}")
print(f"Testimonials: {requests.get('http://localhost:8000/api/testimonials').status_code}")
