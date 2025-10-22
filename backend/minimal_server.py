import socket
import threading
import json

def handle_client(conn, addr):
    try:
        data = conn.recv(1024).decode()
        if data:
            lines = data.split('\n')
            request_line = lines[0]
            path = request_line.split()[1]
            
            response_data = {}
            if '/api/products' in path:
                response_data = [
                    {"id": "crm", "title": "AI-based CRM", "description": "Test CRM", "is_active": True, "category": "product", "features": ["Lead Scoring", "Predictive Analytics"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹50,000/month"},
                    {"id": "erp", "title": "ERP Solutions", "description": "Test ERP", "is_active": True, "category": "product", "features": ["Inventory Management", "Financial Planning"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹75,000/month"},
                    {"id": "hr", "title": "HR Management", "description": "Test HR", "is_active": True, "category": "product", "features": ["Employee Management", "Payroll"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹30,000/month"},
                    {"id": "mail", "title": "Mail Automation", "description": "Test Mail", "is_active": True, "category": "product", "features": ["Campaign Automation", "Personalization"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹25,000/month"},
                    {"id": "operations", "title": "Operation Management", "description": "Test Operations", "is_active": True, "category": "product", "features": ["Process Automation", "Resource Planning"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹60,000/month"},
                    {"id": "web-dev", "title": "Web Development", "description": "Test Web Dev", "is_active": True, "category": "service", "features": ["Responsive Design", "Performance"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹1,00,000/project"},
                    {"id": "system-dev", "title": "System Development", "description": "Test System Dev", "is_active": True, "category": "service", "features": ["Scalable Architecture", "API Development"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹2,00,000/project"},
                    {"id": "company-mgmt", "title": "Company Management", "description": "Test Company Mgmt", "is_active": True, "category": "service", "features": ["Organizational Structure", "Team Collaboration"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹1,50,000/project"}
                ]
            elif '/api/admin/users' in path:
                response_data = [
                    {"_id": "1", "first_name": "John", "last_name": "Doe", "email": "john@example.com", "status": "active", "active_products": [{"key": "crm", "name": "CRM"}], "active_services": [{"key": "web-dev", "name": "Web Development"}], "__type": "user"},
                    {"_id": "2", "first_name": "Jane", "last_name": "Smith", "email": "jane@example.com", "status": "active", "active_products": [{"key": "erp", "name": "ERP"}], "active_services": [{"key": "system-dev", "name": "System Development"}], "__type": "user"}
                ]
            elif '/api/admin/customers' in path:
                response_data = [
                    {"_id": "1", "first_name": "Customer", "last_name": "One", "email": "customer1@example.com", "status": "active", "active_products": [{"key": "hr", "name": "HR Management"}], "active_services": [{"key": "company-mgmt", "name": "Company Management"}], "__type": "customer"}
                ]
            elif '/api/admin/dashboard' in path:
                response_data = {"total_users": 10, "total_products": 8, "total_customers": 5}
            else:
                response_data = {"message": "API endpoint not found"}
            
            response = f"""HTTP/1.1 200 OK
Content-Type: application/json
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization

{json.dumps(response_data)}"""
            
            conn.send(response.encode())
    except Exception as e:
        print(f"Error: {e}")
    finally:
        conn.close()

def start_server():
    server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server.bind(('localhost', 8001))
    server.listen(5)
    print("🚀 Server running on http://localhost:8001")
    
    while True:
        conn, addr = server.accept()
        thread = threading.Thread(target=handle_client, args=(conn, addr))
        thread.start()

if __name__ == "__main__":
    start_server()