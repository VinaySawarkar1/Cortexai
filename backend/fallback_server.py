#!/usr/bin/env python3
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="Cortex AI Technologies - Fallback API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock data
MOCK_PRODUCTS = [
    {
        "id": "crm",
        "title": "AI-based CRM",
        "description": "Advanced Customer Relationship Management with AI-powered insights",
        "is_active": True,
        "category": "product",
        "features": ["Lead Scoring", "Predictive Analytics", "Customer Segmentation"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹50,000/month"
    },
    {
        "id": "erp",
        "title": "ERP Solutions",
        "description": "Comprehensive Enterprise Resource Planning system",
        "is_active": True,
        "category": "product",
        "features": ["Inventory Management", "Financial Planning", "Supply Chain"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹75,000/month"
    },
    {
        "id": "hr",
        "title": "HR Management",
        "description": "Human Resources Management System",
        "is_active": True,
        "category": "product",
        "features": ["Employee Management", "Payroll", "Performance Tracking"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹30,000/month"
    },
    {
        "id": "mail",
        "title": "Mail Automation",
        "description": "Email marketing and automation platform",
        "is_active": True,
        "category": "product",
        "features": ["Campaign Automation", "Personalization", "Analytics"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹25,000/month"
    },
    {
        "id": "operations",
        "title": "Operation Management",
        "description": "Operations management and process optimization",
        "is_active": True,
        "category": "product",
        "features": ["Process Automation", "Resource Planning", "Quality Control"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹60,000/month"
    },
    {
        "id": "web-dev",
        "title": "Web Development",
        "description": "Custom web development services",
        "is_active": True,
        "category": "service",
        "features": ["Responsive Design", "Performance Optimization", "SEO"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹1,00,000/project"
    },
    {
        "id": "system-dev",
        "title": "System Development",
        "description": "Custom system development and integration",
        "is_active": True,
        "category": "service",
        "features": ["Scalable Architecture", "API Development", "Database Design"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹2,00,000/project"
    },
    {
        "id": "company-mgmt",
        "title": "Company Management",
        "description": "Comprehensive company management solutions",
        "is_active": True,
        "category": "service",
        "features": ["Organizational Structure", "Team Collaboration", "Strategic Planning"],
        "image_url": "",
        "video_url": "",
        "thumbnail_url": "",
        "pricing": "₹1,50,000/project"
    }
]

MOCK_USERS = [
    {
        "_id": "1",
        "first_name": "John",
        "last_name": "Doe",
        "email": "john@example.com",
        "status": "active",
        "active_products": [{"key": "crm", "name": "CRM"}],
        "active_services": [{"key": "web-dev", "name": "Web Development"}],
        "__type": "user"
    },
    {
        "_id": "2",
        "first_name": "Jane",
        "last_name": "Smith",
        "email": "jane@example.com",
        "status": "active",
        "active_products": [{"key": "erp", "name": "ERP"}],
        "active_services": [{"key": "system-dev", "name": "System Development"}],
        "__type": "user"
    }
]

MOCK_CUSTOMERS = [
    {
        "_id": "1",
        "first_name": "Customer",
        "last_name": "One",
        "email": "customer1@example.com",
        "status": "active",
        "active_products": [{"key": "hr", "name": "HR Management"}],
        "active_services": [{"key": "company-mgmt", "name": "Company Management"}],
        "__type": "customer"
    }
]

# API Routes
@app.get("/api/products")
async def get_products(active_only: bool = False):
    """Get all products"""
    if active_only:
        return [p for p in MOCK_PRODUCTS if p["is_active"]]
    return MOCK_PRODUCTS

@app.get("/api/admin/users")
async def get_users():
    """Get all users"""
    return MOCK_USERS

@app.get("/api/admin/customers")
async def get_customers():
    """Get all customers"""
    return MOCK_CUSTOMERS

@app.get("/api/admin/dashboard")
async def get_dashboard_stats():
    """Get dashboard statistics"""
    return {
        "total_users": len(MOCK_USERS),
        "total_products": len(MOCK_PRODUCTS),
        "total_customers": len(MOCK_CUSTOMERS),
        "active_products": len([p for p in MOCK_PRODUCTS if p["is_active"]])
    }

@app.put("/api/admin/products/{product_id}")
async def update_product(product_id: str, product_data: dict):
    """Update a product"""
    for i, product in enumerate(MOCK_PRODUCTS):
        if product["id"] == product_id:
            MOCK_PRODUCTS[i].update(product_data)
            return {"message": "Product updated successfully"}
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/api/admin/products")
async def create_product(product_data: dict):
    """Create a new product"""
    product_data["id"] = f"product_{len(MOCK_PRODUCTS) + 1}"
    MOCK_PRODUCTS.append(product_data)
    return {"message": "Product created successfully", "id": product_data["id"]}

@app.delete("/api/admin/products/{product_id}")
async def delete_product(product_id: str):
    """Delete a product"""
    for i, product in enumerate(MOCK_PRODUCTS):
        if product["id"] == product_id:
            del MOCK_PRODUCTS[i]
            return {"message": "Product deleted successfully"}
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/api/admin/products/{product_id}/upload-image")
async def upload_image(product_id: str):
    """Upload product image"""
    return {"message": "Image uploaded successfully", "url": f"/uploads/images/{product_id}.jpg"}

@app.post("/api/admin/products/{product_id}/upload-video")
async def upload_video(product_id: str):
    """Upload product video"""
    return {"message": "Video uploaded successfully", "url": f"/uploads/videos/{product_id}.mp4"}

@app.post("/api/admin/products/{product_id}/upload-thumbnail")
async def upload_thumbnail(product_id: str):
    """Upload product thumbnail"""
    return {"message": "Thumbnail uploaded successfully", "url": f"/uploads/thumbnails/{product_id}.jpg"}

if __name__ == "__main__":
    print("🚀 Starting Cortex AI Fallback Server on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
