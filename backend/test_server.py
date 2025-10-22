from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import uvicorn

# Create the main app
app = FastAPI(title="Cortex AI Technologies API - Test", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Cortex AI Technologies API - Test Mode", "version": "1.0.0"}

# Test API endpoints
@app.get("/api/products")
async def get_products():
    """Get all products - Test endpoint"""
    return [
        {
            "id": "crm",
            "title": "AI-based CRM",
            "description": "Intelligent customer relationship management with AI-powered insights and automation.",
            "features": ["Lead Scoring", "Predictive Analytics", "Automated Workflows", "Customer Insights"],
            "pricing": "Starting at ₹2,999/month",
            "icon": "brain",
            "color": "from-cyan-500 to-blue-600",
            "bg_color": "bg-cyan-50",
            "category": "product",
            "is_active": True,
            "sort_order": 1,
            "image_url": "",
            "video_url": "",
            "thumbnail_url": ""
        },
        {
            "id": "erp",
            "title": "ERP Solutions",
            "description": "Comprehensive enterprise resource planning to streamline your business operations.",
            "features": ["Inventory Management", "Financial Planning", "Supply Chain", "Reporting"],
            "pricing": "Starting at ₹4,999/month",
            "icon": "database",
            "color": "from-blue-500 to-indigo-600",
            "bg_color": "bg-blue-50",
            "category": "product",
            "is_active": True,
            "sort_order": 2,
            "image_url": "",
            "video_url": "",
            "thumbnail_url": ""
        }
    ]

@app.get("/api/team")
async def get_team_members():
    """Get all active team members - Test endpoint"""
    return [
        {
            "id": "team-1",
            "name": "Amit Sharma",
            "role": "CEO & Founder",
            "description": "Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.",
            "image_url": "",
            "linkedin_url": "",
            "email": "amit@cortexaitechnologies.com",
            "sort_order": 1,
            "is_active": True
        },
        {
            "id": "team-2",
            "name": "Priya Patel",
            "role": "CTO",
            "description": "AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.",
            "image_url": "",
            "linkedin_url": "",
            "email": "priya@cortexaitechnologies.com",
            "sort_order": 2,
            "is_active": True
        }
    ]

@app.get("/api/company")
async def get_company_settings():
    """Get company settings - Test endpoint"""
    return {
        "company_name": "Cortex AI Technologies",
        "tagline": "Grow your business with AI-powered solutions",
        "description": "Transform your operations with ARISK's comprehensive suite of AI-based business solutions.",
        "contact_phone": "+91 12345 67890",
        "contact_email": "hello@ariskai.com",
        "address": "Mumbai, India",
        "logo_url": "https://customer-assets.emergentagent.com/job_0068d1e5-1fdb-44b8-9cca-ec403a68aaaa/artifacts/grtgpi6e_image.png"
    }

@app.get("/api/statistics")
async def get_statistics():
    """Get all statistics - Test endpoint"""
    return [
        {
            "metric": "10,000+",
            "label": "Happy Customers",
            "icon": "users",
            "color": "text-cyan-600",
            "sort_order": 1,
            "is_visible": True
        },
        {
            "metric": "300%",
            "label": "Average ROI",
            "icon": "trending-up",
            "color": "text-green-600",
            "sort_order": 2,
            "is_visible": True
        },
        {
            "metric": "₹500M+",
            "label": "Revenue Generated",
            "icon": "dollar-sign",
            "color": "text-blue-600",
            "sort_order": 3,
            "is_visible": True
        },
        {
            "metric": "4.9/5",
            "label": "Customer Rating",
            "icon": "star",
            "color": "text-yellow-600",
            "sort_order": 4,
            "is_visible": True
        }
    ]

@app.get("/api/testimonials")
async def get_testimonials():
    """Get all testimonials - Test endpoint"""
    return [
        {
            "name": "Rajesh Kumar",
            "position": "CEO",
            "company": "TechFlow Solutions",
            "rating": 5,
            "testimonial": "Cortex AI Technologies transformed our business operations completely. The CRM system increased our sales by 150% within 6 months.",
            "results": {"metric": "150%", "description": "Increase in Sales"},
            "is_approved": True
        },
        {
            "name": "Priya Sharma",
            "position": "Operations Director",
            "company": "Global Enterprises",
            "rating": 5,
            "testimonial": "The ERP solution streamlined our entire workflow. We reduced operational costs by 40% while improving efficiency.",
            "results": {"metric": "40%", "description": "Cost Reduction"},
            "is_approved": True
        }
    ]

@app.post("/api/contact")
async def submit_contact(contact_data: dict):
    """Submit contact form - Test endpoint"""
    return {
        "success": True,
        "message": "Thank you for contacting us! We'll get back to you soon."
    }

# Admin endpoints (mock)
@app.post("/api/admin/login")
async def admin_login(login_data: dict):
    """Admin login - Test endpoint"""
    if login_data.get("username") == "admin" and login_data.get("password") == "admin123":
        return {
            "access_token": "test_admin_token_12345",
            "expires_in": 3600,
            "user_info": {
                "id": "admin_1",
                "username": "admin",
                "email": "admin@ariskai.com",
                "type": "admin"
            }
        }
    else:
        raise HTTPException(status_code=401, detail="Invalid credentials")

@app.get("/api/admin/dashboard")
async def get_dashboard_stats():
    """Get dashboard statistics - Test endpoint"""
    return {
        "total_users": 150,
        "pending_users": 5,
        "total_contacts": 25,
        "new_contacts": 3,
        "total_jobs": 8,
        "active_jobs": 6,
        "total_applications": 45,
        "new_applications": 12,
        "total_products": 8,
        "active_products": 8
    }

@app.get("/api/admin/users")
async def get_users():
    """Get all users - Test endpoint"""
    return [
        {
            "id": "user_1",
            "first_name": "John",
            "last_name": "Doe",
            "email": "john@example.com",
            "company": "TechCorp",
            "phone": "+1234567890",
            "status": "active",
            "created_at": "2024-01-15T10:30:00Z"
        },
        {
            "id": "user_2",
            "first_name": "Jane",
            "last_name": "Smith",
            "email": "jane@example.com",
            "company": "InnovateLabs",
            "phone": "+1234567891",
            "status": "pending",
            "created_at": "2024-01-20T14:45:00Z"
        }
    ]

@app.get("/api/admin/customers")
async def get_auth_customers():
    """List authentication users - Test endpoint"""
    return [
        {
            "_id": "customer_1",
            "email": "customer1@example.com",
            "mobile": "+919876543210",
            "first_name": "John",
            "last_name": "Doe",
            "company_name": "TechCorp Solutions",
            "role": "customer",
            "status": "active",
            "email_verified": True,
            "mobile_verified": True,
            "active_products": [
                {"key": "crm", "name": "CRM Suite", "status": "active", "tier": "pro"},
                {"key": "hr", "name": "HR Management", "status": "active", "tier": "standard"}
            ],
            "active_services": [
                {"key": "web-dev", "name": "Website Development", "status": "active", "plan": "monthly"}
            ],
            "created_at": "2024-01-15T10:30:00Z"
        }
    ]

@app.get("/api/admin/team")
async def get_team_members_admin():
    """Get all team members (Admin) - Test endpoint"""
    return [
        {
            "id": "team-1",
            "name": "Amit Sharma",
            "role": "CEO & Founder",
            "description": "Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.",
            "image_url": "",
            "linkedin_url": "",
            "email": "amit@cortexaitechnologies.com",
            "sort_order": 1,
            "is_active": True
        },
        {
            "id": "team-2",
            "name": "Priya Patel",
            "role": "CTO",
            "description": "AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.",
            "image_url": "",
            "linkedin_url": "",
            "email": "priya@cortexaitechnologies.com",
            "sort_order": 2,
            "is_active": True
        }
    ]

@app.get("/api/admin/contact-messages")
async def get_contact_messages():
    """Get all contact messages (Admin) - Test endpoint"""
    return [
        {
            "id": "contact_1",
            "first_name": "Alice",
            "last_name": "Johnson",
            "email": "alice@example.com",
            "company": "TechStart Inc",
            "service": "CRM Implementation",
            "status": "new",
            "created_at": "2024-01-20T09:15:00Z"
        },
        {
            "id": "contact_2",
            "first_name": "Bob",
            "last_name": "Wilson",
            "email": "bob@example.com",
            "company": "Enterprise Corp",
            "service": "ERP Consultation",
            "status": "read",
            "created_at": "2024-01-19T16:30:00Z"
        }
    ]

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)