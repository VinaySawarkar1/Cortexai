#!/usr/bin/env python3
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
                    {"id": "crm", "title": "AI-based CRM", "description": "Test CRM", "is_active": True, "category": "product", "features": ["Lead Scoring", "Predictive Analytics"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹50,000/month"},
                    {"id": "erp", "title": "ERP Solutions", "description": "Test ERP", "is_active": True, "category": "product", "features": ["Inventory Management", "Financial Planning"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹75,000/month"},
                    {"id": "hr", "title": "HR Management", "description": "Test HR", "is_active": True, "category": "product", "features": ["Employee Management", "Payroll"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹30,000/month"},
                    {"id": "mail", "title": "Mail Automation", "description": "Test Mail", "is_active": True, "category": "product", "features": ["Campaign Automation", "Personalization"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹25,000/month"},
                    {"id": "operations", "title": "Operation Management", "description": "Test Operations", "is_active": True, "category": "product", "features": ["Process Automation", "Resource Planning"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹60,000/month"},
                    {"id": "web-dev", "title": "Web Development", "description": "Test Web Dev", "is_active": True, "category": "service", "features": ["Responsive Design", "Performance"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹1,00,000/project"},
                    {"id": "system-dev", "title": "System Development", "description": "Test System Dev", "is_active": True, "category": "service", "features": ["Scalable Architecture", "API Development"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹2,00,000/project"},
                    {"id": "company-mgmt", "title": "Company Management", "description": "Test Company Mgmt", "is_active": True, "category": "service", "features": ["Organizational Structure", "Team Collaboration"], "image_url": "", "video_url": "", "thumbnail_url": "", "pricing": "₹1,50,000/project"}
                ]
            elif '/api/admin/users' in self.path:
                data = [
                    {"_id": "1", "first_name": "John", "last_name": "Doe", "email": "john@example.com", "status": "active", "active_products": [{"key": "crm", "name": "CRM"}], "active_services": [{"key": "web-dev", "name": "Web Development"}], "__type": "user"},
                    {"_id": "2", "first_name": "Jane", "last_name": "Smith", "email": "jane@example.com", "status": "active", "active_products": [{"key": "erp", "name": "ERP"}], "active_services": [{"key": "system-dev", "name": "System Development"}], "__type": "user"}
                ]
            elif '/api/admin/customers' in self.path:
                data = [
                    {"_id": "1", "first_name": "Customer", "last_name": "One", "email": "customer1@example.com", "status": "active", "active_products": [{"key": "hr", "name": "HR Management"}], "active_services": [{"key": "company-mgmt", "name": "Company Management"}], "__type": "customer"}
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

if __name__ == "__main__":
    PORT = 8000
    print(f"🚀 Starting Cortex AI Server on port {PORT}")
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        print(f"✅ Server running at http://localhost:{PORT}")
        print("📋 Available endpoints:")
        print("  - GET /api/products")
        print("  - GET /api/admin/users")
        print("  - GET /api/admin/customers")
        print("  - GET /api/admin/dashboard")
        print("  - PUT /api/admin/products/{id}")
        print("\n🔄 Server ready! Press Ctrl+C to stop.")
        httpd.serve_forever()
