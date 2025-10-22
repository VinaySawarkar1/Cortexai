import requests
import json

def test_api():
    base_url = "http://localhost:8000"
    
    print("Testing API endpoints...")
    
    # Test health endpoint
    try:
        response = requests.get(f"{base_url}/health", timeout=5)
        print(f"Health endpoint: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"Health endpoint failed: {e}")
        return
    
    # Test products endpoint
    try:
        response = requests.get(f"{base_url}/api/products", timeout=5)
        print(f"Products endpoint: {response.status_code}")
        if response.status_code == 200:
            products = response.json()
            print(f"Found {len(products)} products")
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Products endpoint failed: {e}")
    
    # Test team endpoint
    try:
        response = requests.get(f"{base_url}/api/team", timeout=5)
        print(f"Team endpoint: {response.status_code}")
        if response.status_code == 200:
            team = response.json()
            print(f"Found {len(team)} team members")
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Team endpoint failed: {e}")
    
    # Test company endpoint
    try:
        response = requests.get(f"{base_url}/api/company", timeout=5)
        print(f"Company endpoint: {response.status_code}")
        if response.status_code == 200:
            company = response.json()
            print(f"Company: {company.get('company_name', 'N/A')}")
        else:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"Company endpoint failed: {e}")
    
    # Test admin login
    try:
        login_data = {"username": "admin", "password": "admin123"}
        response = requests.post(f"{base_url}/api/admin/login", json=login_data, timeout=5)
        print(f"Admin login: {response.status_code}")
        if response.status_code == 200:
            token_data = response.json()
            token = token_data.get('access_token')
            print(f"Login successful, token: {token[:20]}...")
            
            # Test admin dashboard
            headers = {"Authorization": f"Bearer {token}"}
            response = requests.get(f"{base_url}/api/admin/dashboard", headers=headers, timeout=5)
            print(f"Admin dashboard: {response.status_code}")
            if response.status_code == 200:
                dashboard = response.json()
                print(f"Dashboard stats: {dashboard}")
        else:
            print(f"Login failed: {response.text}")
    except Exception as e:
        print(f"Admin login failed: {e}")

if __name__ == "__main__":
    test_api()
