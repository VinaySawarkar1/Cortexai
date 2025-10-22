#!/usr/bin/env python3
"""
Comprehensive API endpoint testing script
Tests all admin panel and website endpoints
"""

import requests
import json
import time
from datetime import datetime

BASE_URL = "http://localhost:8000"
API_BASE = f"{BASE_URL}/api"

def test_endpoint(method, url, data=None, headers=None, expected_status=200):
    """Test a single endpoint"""
    try:
        if method.upper() == "GET":
            response = requests.get(url, headers=headers, timeout=10)
        elif method.upper() == "POST":
            response = requests.post(url, json=data, headers=headers, timeout=10)
        elif method.upper() == "PUT":
            response = requests.put(url, json=data, headers=headers, timeout=10)
        elif method.upper() == "DELETE":
            response = requests.delete(url, headers=headers, timeout=10)
        
        status = "✅ PASS" if response.status_code == expected_status else "❌ FAIL"
        print(f"{status} {method.upper()} {url} - Status: {response.status_code}")
        
        if response.status_code != expected_status:
            print(f"   Error: {response.text[:200]}...")
        
        return response.status_code == expected_status, response
        
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL {method.upper()} {url} - Error: {str(e)}")
        return False, None

def main():
    print("🚀 Starting comprehensive API endpoint testing...")
    print("=" * 60)
    
    # Test basic endpoints first
    print("\n📋 Testing Basic Endpoints:")
    test_endpoint("GET", f"{BASE_URL}/")
    test_endpoint("GET", f"{BASE_URL}/health")
    
    # Test website endpoints (public)
    print("\n🌐 Testing Website Endpoints:")
    test_endpoint("GET", f"{API_BASE}/products")
    test_endpoint("GET", f"{API_BASE}/team")
    test_endpoint("GET", f"{API_BASE}/company")
    test_endpoint("GET", f"{API_BASE}/statistics")
    test_endpoint("GET", f"{API_BASE}/testimonials")
    
    # Test contact form submission
    contact_data = {
        "first_name": "Test",
        "last_name": "User",
        "email": "test@example.com",
        "company": "Test Company",
        "phone": "+1234567890",
        "service": "CRM Implementation",
        "message": "This is a test message"
    }
    test_endpoint("POST", f"{API_BASE}/contact", data=contact_data)
    
    # Test admin login
    print("\n🔐 Testing Admin Authentication:")
    admin_login_data = {
        "username": "admin",
        "password": "admin123"
    }
    success, login_response = test_endpoint("POST", f"{API_BASE}/admin/login", data=admin_login_data)
    
    admin_token = None
    admin_headers = None
    
    if success and login_response:
        try:
            login_data = login_response.json()
            admin_token = login_data.get("access_token")
            admin_headers = {"Authorization": f"Bearer {admin_token}", "Content-Type": "application/json"}
            print(f"   ✅ Admin token obtained: {admin_token[:20]}...")
        except:
            print("   ❌ Failed to parse admin login response")
    
    # Test admin endpoints (protected)
    if admin_headers:
        print("\n👑 Testing Admin Endpoints:")
        test_endpoint("GET", f"{API_BASE}/admin/verify", headers=admin_headers)
        test_endpoint("GET", f"{API_BASE}/admin/dashboard", headers=admin_headers)
        test_endpoint("GET", f"{API_BASE}/admin/users", headers=admin_headers)
        test_endpoint("GET", f"{API_BASE}/admin/customers", headers=admin_headers)
        test_endpoint("GET", f"{API_BASE}/admin/team", headers=admin_headers)
        test_endpoint("GET", f"{API_BASE}/admin/contact-messages", headers=admin_headers)
        
        # Test product management
        print("\n📦 Testing Product Management:")
        test_endpoint("GET", f"{API_BASE}/products?active_only=false", headers=admin_headers)
        
        # Test team management
        print("\n👥 Testing Team Management:")
        team_data = {
            "name": "Test Member",
            "role": "Test Role",
            "description": "Test description",
            "email": "test@example.com",
            "sort_order": 99,
            "is_active": True
        }
        test_endpoint("POST", f"{API_BASE}/admin/team", data=team_data, headers=admin_headers)
    
    # Test auth endpoints
    print("\n🔑 Testing Authentication Endpoints:")
    auth_data = {
        "email": "test@example.com",
        "mobile": "+1234567890",
        "password": "testpassword123",
        "first_name": "Test",
        "last_name": "User",
        "company_name": "Test Company"
    }
    test_endpoint("POST", f"{API_BASE}/auth/register", data=auth_data)
    
    auth_login_data = {
        "email": "test@example.com",
        "password": "testpassword123"
    }
    test_endpoint("POST", f"{API_BASE}/auth/login", data=auth_login_data)
    
    print("\n" + "=" * 60)
    print("🏁 API endpoint testing completed!")
    print(f"📅 Test completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

if __name__ == "__main__":
    main()
