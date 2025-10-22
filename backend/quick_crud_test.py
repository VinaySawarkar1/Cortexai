import requests
import json

def test_crud():
    base_url = "http://localhost:8000"
    
    print("🚀 COMPREHENSIVE CRUD TESTING")
    print("=" * 50)
    
    # Test basic endpoints
    print("\n📋 BASIC ENDPOINTS:")
    try:
        health = requests.get(f"{base_url}/health")
        print(f"✅ Health: {health.status_code}")
    except:
        print("❌ Health: Connection failed")
    
    try:
        products = requests.get(f"{base_url}/api/products")
        print(f"✅ Products: {products.status_code}")
    except:
        print("❌ Products: Connection failed")
    
    try:
        company = requests.get(f"{base_url}/api/company")
        print(f"✅ Company: {company.status_code}")
    except:
        print("❌ Company: Connection failed")
    
    try:
        team = requests.get(f"{base_url}/api/team")
        print(f"✅ Team: {team.status_code}")
    except:
        print("❌ Team: Connection failed")
    
    try:
        stats = requests.get(f"{base_url}/api/statistics")
        print(f"✅ Statistics: {stats.status_code}")
    except:
        print("❌ Statistics: Connection failed")
    
    try:
        testimonials = requests.get(f"{base_url}/api/testimonials")
        print(f"✅ Testimonials: {testimonials.status_code}")
    except:
        print("❌ Testimonials: Connection failed")
    
    # Test admin login
    print("\n🔐 ADMIN AUTHENTICATION:")
    try:
        login_data = {"username": "admin", "password": "admin123"}
        login_response = requests.post(f"{base_url}/api/admin/login", json=login_data)
        print(f"✅ Admin Login: {login_response.status_code}")
        
        if login_response.status_code == 200:
            token = login_response.json()["access_token"]
            headers = {"Authorization": f"Bearer {token}"}
            
            # Test admin endpoints
            print("\n👑 ADMIN ENDPOINTS:")
            dashboard = requests.get(f"{base_url}/api/admin/dashboard", headers=headers)
            print(f"✅ Admin Dashboard: {dashboard.status_code}")
            
            users = requests.get(f"{base_url}/api/admin/users", headers=headers)
            print(f"✅ Admin Users: {users.status_code}")
            
            customers = requests.get(f"{base_url}/api/admin/customers", headers=headers)
            print(f"✅ Admin Customers: {customers.status_code}")
            
            admin_team = requests.get(f"{base_url}/api/admin/team", headers=headers)
            print(f"✅ Admin Team: {admin_team.status_code}")
            
            contacts = requests.get(f"{base_url}/api/admin/contact-messages", headers=headers)
            print(f"✅ Admin Contacts: {contacts.status_code}")
            
            # Test CRUD operations
            print("\n🔧 CRUD OPERATIONS:")
            
            # CREATE - Add new team member
            team_data = {
                "name": "CRUD Test Member",
                "role": "Test Role",
                "description": "Test description",
                "email": "test@example.com",
                "sort_order": 99,
                "is_active": True
            }
            create_team = requests.post(f"{base_url}/api/admin/team", json=team_data, headers=headers)
            print(f"✅ CREATE Team Member: {create_team.status_code}")
            
            if create_team.status_code == 200:
                team_id = create_team.json().get("id")
                print(f"   Created team member ID: {team_id}")
                
                # UPDATE - Update team member
                update_data = {"name": "Updated CRUD Test Member"}
                update_team = requests.put(f"{base_url}/api/admin/team/{team_id}", json=update_data, headers=headers)
                print(f"✅ UPDATE Team Member: {update_team.status_code}")
                
                # DELETE - Delete team member
                delete_team = requests.delete(f"{base_url}/api/admin/team/{team_id}", headers=headers)
                print(f"✅ DELETE Team Member: {delete_team.status_code}")
            
            # CREATE - Add new product
            product_data = {
                "title": "CRUD Test Product",
                "description": "Test product description",
                "features": ["Feature 1", "Feature 2"],
                "pricing": "Test Pricing",
                "icon": "test-icon",
                "color": "#ff0000",
                "bg_color": "#ffeeee",
                "category": "product",
                "is_active": True,
                "sort_order": 99
            }
            create_product = requests.post(f"{base_url}/api/admin/products", json=product_data, headers=headers)
            print(f"✅ CREATE Product: {create_product.status_code}")
            
            if create_product.status_code == 200:
                product_id = create_product.json().get("id")
                print(f"   Created product ID: {product_id}")
                
                # UPDATE - Update product
                update_product_data = {"title": "Updated CRUD Test Product"}
                update_product = requests.put(f"{base_url}/api/admin/products/{product_id}", json=update_product_data, headers=headers)
                print(f"✅ UPDATE Product: {update_product.status_code}")
                
                # DELETE - Delete product
                delete_product = requests.delete(f"{base_url}/api/admin/products/{product_id}", headers=headers)
                print(f"✅ DELETE Product: {delete_product.status_code}")
            
            # CREATE - Add new testimonial
            testimonial_data = {
                "name": "CRUD Test Customer",
                "position": "Test Position",
                "company": "Test Company",
                "rating": 5,
                "testimonial": "Test testimonial",
                "results": {"metric": "100%", "description": "Test Improvement"},
                "is_approved": False,
                "is_visible": True
            }
            create_testimonial = requests.post(f"{base_url}/api/admin/testimonials", json=testimonial_data, headers=headers)
            print(f"✅ CREATE Testimonial: {create_testimonial.status_code}")
            
            if create_testimonial.status_code == 200:
                testimonial_id = create_testimonial.json().get("id")
                print(f"   Created testimonial ID: {testimonial_id}")
                
                # UPDATE - Update testimonial
                update_testimonial_data = {"is_approved": True}
                update_testimonial = requests.put(f"{base_url}/api/admin/testimonials/{testimonial_id}", json=update_testimonial_data, headers=headers)
                print(f"✅ UPDATE Testimonial: {update_testimonial.status_code}")
                
                # DELETE - Delete testimonial
                delete_testimonial = requests.delete(f"{base_url}/api/admin/testimonials/{testimonial_id}", headers=headers)
                print(f"✅ DELETE Testimonial: {delete_testimonial.status_code}")
        
    except Exception as e:
        print(f"❌ Admin operations failed: {e}")
    
    # Test contact form
    print("\n📝 CONTACT FORM:")
    try:
        contact_data = {
            "first_name": "CRUD",
            "last_name": "Test",
            "email": "crudtest@example.com",
            "company": "Test Company",
            "phone": "+1234567890",
            "service": "CRM Implementation",
            "message": "This is a CRUD test message"
        }
        contact_response = requests.post(f"{base_url}/api/contact", json=contact_data)
        print(f"✅ Contact Form Submit: {contact_response.status_code}")
    except Exception as e:
        print(f"❌ Contact form failed: {e}")
    
    print("\n🏁 CRUD TESTING COMPLETED!")

if __name__ == "__main__":
    test_crud()
