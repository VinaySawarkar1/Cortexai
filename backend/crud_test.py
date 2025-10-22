#!/usr/bin/env python3
"""
Comprehensive CRUD Testing Script for All API Endpoints
Tests Create, Read, Update, Delete operations for all endpoints
"""

import requests
import json
import time
from datetime import datetime

BASE_URL = "http://localhost:8000"
API_BASE = f"{BASE_URL}/api"

def test_crud_endpoint(endpoint_name, method, url, data=None, headers=None, expected_status=200):
    """Test a single CRUD operation"""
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
        print(f"{status} {endpoint_name} - {method.upper()} {url} - Status: {response.status_code}")
        
        if response.status_code != expected_status:
            print(f"   Error: {response.text[:100]}...")
        
        return response.status_code == expected_status, response
        
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL {endpoint_name} - {method.upper()} {url} - Error: {str(e)}")
        return False, None

def main():
    print("🚀 COMPREHENSIVE CRUD TESTING FOR ALL ENDPOINTS")
    print("=" * 70)
    
    # Get admin token first
    print("\n🔐 Getting Admin Authentication Token...")
    admin_login_data = {"username": "admin", "password": "admin123"}
    success, login_response = test_crud_endpoint("Admin Login", "POST", f"{API_BASE}/admin/login", data=admin_login_data)
    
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
            return
    
    print("\n" + "=" * 70)
    print("📋 TESTING BASIC ENDPOINTS (READ OPERATIONS)")
    print("=" * 70)
    
    # Basic endpoints
    test_crud_endpoint("Health Check", "GET", f"{BASE_URL}/health")
    test_crud_endpoint("Root Endpoint", "GET", f"{BASE_URL}/")
    
    print("\n" + "=" * 70)
    print("🌐 TESTING WEBSITE ENDPOINTS (READ OPERATIONS)")
    print("=" * 70)
    
    # Website endpoints (public read operations)
    test_crud_endpoint("Products List", "GET", f"{API_BASE}/products")
    test_crud_endpoint("Team Members", "GET", f"{API_BASE}/team")
    test_crud_endpoint("Company Settings", "GET", f"{API_BASE}/company")
    test_crud_endpoint("Statistics", "GET", f"{API_BASE}/statistics")
    test_crud_endpoint("Testimonials", "GET", f"{API_BASE}/testimonials")
    test_crud_endpoint("Jobs List", "GET", f"{API_BASE}/jobs")
    
    print("\n" + "=" * 70)
    print("📝 TESTING CONTACT FORM (CREATE OPERATION)")
    print("=" * 70)
    
    # Contact form submission (CREATE)
    contact_data = {
        "first_name": "Test",
        "last_name": "User",
        "email": "test@example.com",
        "company": "Test Company",
        "phone": "+1234567890",
        "service": "CRM Implementation",
        "message": "This is a test message for CRUD testing"
    }
    test_crud_endpoint("Contact Form Submit", "POST", f"{API_BASE}/contact", data=contact_data)
    
    print("\n" + "=" * 70)
    print("👑 TESTING ADMIN ENDPOINTS (ALL CRUD OPERATIONS)")
    print("=" * 70)
    
    if admin_headers:
        # Admin dashboard (READ)
        test_crud_endpoint("Admin Dashboard", "GET", f"{API_BASE}/admin/dashboard", headers=admin_headers)
        test_crud_endpoint("Admin Verify", "GET", f"{API_BASE}/admin/verify", headers=admin_headers)
        
        # Users management (READ)
        test_crud_endpoint("Admin Users List", "GET", f"{API_BASE}/admin/users", headers=admin_headers)
        test_crud_endpoint("Admin Customers List", "GET", f"{API_BASE}/admin/customers", headers=admin_headers)
        
        # Team management (READ)
        test_crud_endpoint("Admin Team List", "GET", f"{API_BASE}/admin/team", headers=admin_headers)
        
        # Contact messages (READ)
        test_crud_endpoint("Admin Contact Messages", "GET", f"{API_BASE}/admin/contact-messages", headers=admin_headers)
        
        # Products management (READ)
        test_crud_endpoint("Admin Products List", "GET", f"{API_BASE}/products?active_only=false", headers=admin_headers)
        
        print("\n" + "-" * 50)
        print("🔧 TESTING ADMIN CREATE OPERATIONS")
        print("-" * 50)
        
        # Create new team member (CREATE)
        team_data = {
            "name": "CRUD Test Member",
            "role": "Test Role",
            "description": "This is a test team member for CRUD testing",
            "email": "crudtest@example.com",
            "sort_order": 99,
            "is_active": True
        }
        success, team_response = test_crud_endpoint("Create Team Member", "POST", f"{API_BASE}/admin/team", data=team_data, headers=admin_headers)
        
        created_team_id = None
        if success and team_response:
            try:
                team_data_response = team_response.json()
                created_team_id = team_data_response.get("id")
                print(f"   ✅ Created team member with ID: {created_team_id}")
            except:
                print("   ❌ Failed to parse team creation response")
        
        # Create new product (CREATE)
        product_data = {
            "title": "CRUD Test Product",
            "description": "This is a test product for CRUD testing",
            "features": ["Test Feature 1", "Test Feature 2"],
            "pricing": "Test Pricing",
            "icon": "test-icon",
            "color": "#ff0000",
            "bg_color": "#ffeeee",
            "category": "product",
            "is_active": True,
            "sort_order": 99
        }
        success, product_response = test_crud_endpoint("Create Product", "POST", f"{API_BASE}/admin/products", data=product_data, headers=admin_headers)
        
        created_product_id = None
        if success and product_response:
            try:
                product_data_response = product_response.json()
                created_product_id = product_data_response.get("id")
                print(f"   ✅ Created product with ID: {created_product_id}")
            except:
                print("   ❌ Failed to parse product creation response")
        
        # Create new testimonial (CREATE)
        testimonial_data = {
            "name": "CRUD Test Customer",
            "position": "Test Position",
            "company": "Test Company",
            "rating": 5,
            "testimonial": "This is a test testimonial for CRUD testing",
            "results": {"metric": "100%", "description": "Test Improvement"},
            "is_approved": False,
            "is_visible": True
        }
        success, testimonial_response = test_crud_endpoint("Create Testimonial", "POST", f"{API_BASE}/admin/testimonials", data=testimonial_data, headers=admin_headers)
        
        created_testimonial_id = None
        if success and testimonial_response:
            try:
                testimonial_data_response = testimonial_response.json()
                created_testimonial_id = testimonial_data_response.get("id")
                print(f"   ✅ Created testimonial with ID: {created_testimonial_id}")
            except:
                print("   ❌ Failed to parse testimonial creation response")
        
        print("\n" + "-" * 50)
        print("✏️ TESTING ADMIN UPDATE OPERATIONS")
        print("-" * 50)
        
        # Update team member (UPDATE)
        if created_team_id:
            update_team_data = {
                "name": "Updated CRUD Test Member",
                "role": "Updated Test Role",
                "description": "This is an updated test team member",
                "is_active": True
            }
            test_crud_endpoint("Update Team Member", "PUT", f"{API_BASE}/admin/team/{created_team_id}", data=update_team_data, headers=admin_headers)
        
        # Update product (UPDATE)
        if created_product_id:
            update_product_data = {
                "title": "Updated CRUD Test Product",
                "description": "This is an updated test product",
                "is_active": False
            }
            test_crud_endpoint("Update Product", "PUT", f"{API_BASE}/admin/products/{created_product_id}", data=update_product_data, headers=admin_headers)
        
        # Update testimonial (UPDATE)
        if created_testimonial_id:
            update_testimonial_data = {
                "is_approved": True,
                "is_visible": True
            }
            test_crud_endpoint("Update Testimonial", "PUT", f"{API_BASE}/admin/testimonials/{created_testimonial_id}", data=update_testimonial_data, headers=admin_headers)
        
        print("\n" + "-" * 50)
        print("🗑️ TESTING ADMIN DELETE OPERATIONS")
        print("-" * 50)
        
        # Delete team member (DELETE)
        if created_team_id:
            test_crud_endpoint("Delete Team Member", "DELETE", f"{API_BASE}/admin/team/{created_team_id}", headers=admin_headers)
        
        # Delete product (DELETE)
        if created_product_id:
            test_crud_endpoint("Delete Product", "DELETE", f"{API_BASE}/admin/products/{created_product_id}", headers=admin_headers)
        
        # Delete testimonial (DELETE)
        if created_testimonial_id:
            test_crud_endpoint("Delete Testimonial", "DELETE", f"{API_BASE}/admin/testimonials/{created_testimonial_id}", headers=admin_headers)
    
    print("\n" + "=" * 70)
    print("🔑 TESTING AUTHENTICATION ENDPOINTS")
    print("=" * 70)
    
    # Auth endpoints
    auth_data = {
        "email": "crudtest@example.com",
        "mobile": "+1234567890",
        "password": "testpassword123",
        "first_name": "CRUD",
        "last_name": "Test",
        "company_name": "CRUD Test Company"
    }
    test_crud_endpoint("Auth Register", "POST", f"{API_BASE}/auth/register", data=auth_data)
    
    auth_login_data = {
        "email": "crudtest@example.com",
        "password": "testpassword123"
    }
    test_crud_endpoint("Auth Login", "POST", f"{API_BASE}/auth/login", data=auth_login_data)
    
    print("\n" + "=" * 70)
    print("📊 TESTING STATISTICS AND ANALYTICS")
    print("=" * 70)
    
    if admin_headers:
        # Statistics CRUD
        stat_data = {
            "metric": "CRUD Test",
            "label": "Test Metric",
            "icon": "test-icon",
            "color": "text-red-600",
            "sort_order": 99,
            "is_visible": True
        }
        success, stat_response = test_crud_endpoint("Create Statistic", "POST", f"{API_BASE}/admin/statistics", data=stat_data, headers=admin_headers)
        
        created_stat_id = None
        if success and stat_response:
            try:
                stat_data_response = stat_response.json()
                created_stat_id = stat_data_response.get("id")
                print(f"   ✅ Created statistic with ID: {created_stat_id}")
            except:
                print("   ❌ Failed to parse statistic creation response")
        
        # Update and delete statistic
        if created_stat_id:
            update_stat_data = {"is_visible": False}
            test_crud_endpoint("Update Statistic", "PUT", f"{API_BASE}/admin/statistics/{created_stat_id}", data=update_stat_data, headers=admin_headers)
            test_crud_endpoint("Delete Statistic", "DELETE", f"{API_BASE}/admin/statistics/{created_stat_id}", headers=admin_headers)
    
    print("\n" + "=" * 70)
    print("🏁 CRUD TESTING COMPLETED!")
    print(f"📅 Test completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 70)

if __name__ == "__main__":
    main()
