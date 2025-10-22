import http.server
import socketserver
import json
from urllib.parse import urlparse, parse_qs

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith('/api/'):
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
            self.end_headers()
            
            if '/api/products' in self.path:
                data = [
                    {"id": "crm", "title": "AI-based CRM", "description": "Test CRM", "is_active": True, "category": "product", "features": ["Lead Scoring", "Predictive Analytics"], "image_url": "", "video_url": "", "thumbnail_url": ""},
                    {"id": "erp", "title": "ERP Solutions", "description": "Test ERP", "is_active": True, "category": "product", "features": ["Inventory Management", "Financial Planning"], "image_url": "", "video_url": "", "thumbnail_url": ""}
                ]
            elif '/api/admin/users' in self.path:
                data = [
                    {"_id": "1", "first_name": "John", "last_name": "Doe", "email": "john@example.com", "status": "active", "active_products": [{"key": "crm", "name": "CRM"}], "active_services": [{"key": "web-dev", "name": "Web Development"}]}
                ]
            elif '/api/admin/customers' in self.path:
                data = [
                    {"_id": "1", "first_name": "Customer", "last_name": "One", "email": "customer1@example.com", "status": "active", "active_products": [{"key": "hr", "name": "HR Management"}], "active_services": [{"key": "company-mgmt", "name": "Company Management"}]}
                ]
            elif '/api/admin/dashboard' in self.path:
                data = {"total_users": 10, "total_products": 8, "total_customers": 5}
            else:
                data = {"message": "API endpoint not found"}
            
            self.wfile.write(json.dumps(data).encode())
        else:
            super().do_GET()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
    
    def do_PUT(self):
        if self.path.startswith('/api/'):
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({"message": "Updated successfully"}).encode())
        else:
            super().do_PUT()

PORT = 8000
with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
    print(f"Server running on port {PORT}")
    httpd.serve_forever()
