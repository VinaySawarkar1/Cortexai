import socket
import threading
import json

def handle_request(conn, addr):
    try:
        data = conn.recv(1024).decode()
        if data:
            lines = data.split('\n')
            request_line = lines[0]
            path = request_line.split()[1]
            
            response_data = {}
            if '/api/products' in path:
                response_data = [
                    {"id": "crm", "title": "AI-based CRM", "description": "Test CRM", "is_active": True, "category": "product", "features": ["Lead Scoring", "Predictive Analytics"], "image_url": "", "video_url": "", "thumbnail_url": ""},
                    {"id": "erp", "title": "ERP Solutions", "description": "Test ERP", "is_active": True, "category": "product", "features": ["Inventory Management", "Financial Planning"], "image_url": "", "video_url": "", "thumbnail_url": ""}
                ]
            elif '/api/admin/users' in path:
                response_data = [
                    {"_id": "1", "first_name": "John", "last_name": "Doe", "email": "john@example.com", "status": "active", "active_products": [{"key": "crm", "name": "CRM"}], "active_services": [{"key": "web-dev", "name": "Web Development"}]}
                ]
            elif '/api/admin/customers' in path:
                response_data = [
                    {"_id": "1", "first_name": "Customer", "last_name": "One", "email": "customer1@example.com", "status": "active", "active_products": [{"key": "hr", "name": "HR Management"}], "active_services": [{"key": "company-mgmt", "name": "Company Management"}]}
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
        print(f"Error handling request: {e}")
    finally:
        conn.close()

def start_server():
    server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server.bind(('localhost', 8000))
    server.listen(5)
    print("Server running on http://localhost:8000")
    
    while True:
        conn, addr = server.accept()
        thread = threading.Thread(target=handle_request, args=(conn, addr))
        thread.start()

if __name__ == "__main__":
    start_server()
