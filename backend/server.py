import uuid
from pathlib import Path
from fastapi import FastAPI, APIRouter, HTTPException, Depends, UploadFile, File, Form, status
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from pathlib import Path
import os
import logging
from datetime import datetime, timedelta
from typing import List, Optional

# Import our modules
from models import *
from database import *
from auth import *
from file_upload import *
from email_service import *
from auth_routes import auth_router
from auth_service import AuthService
import razorpay
import hashlib
import hmac
import json

# Razorpay configuration
RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "rzp_test_1234567890")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "test_secret_key")
razorpay_client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_database()
    logger.info("🚀 Cortex AI Technologies API started successfully")
    yield
    # Shutdown
    await close_database()
    logger.info("👋 Cortex AI Technologies API shut down gracefully")

# Create the main app with lifespan
app = FastAPI(title="Cortex AI Technologies API", version="1.0.0", lifespan=lifespan)

# Create API router
api_router = APIRouter(prefix="/api")

# Mount static files
app.mount("/uploads", StaticFiles(directory=str(ROOT_DIR / "uploads")), name="uploads")

def validate_image_file(file: UploadFile) -> bool:
    """Validate uploaded image file"""
    if not file.content_type:
        return False
    
    allowed_types = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]
    return file.content_type in allowed_types

async def save_image(file: UploadFile) -> str:
    """Save uploaded image and return URL"""
    # Create uploads directory if it doesn't exist
    uploads_dir = ROOT_DIR / "uploads"
    uploads_dir.mkdir(exist_ok=True)
    
    # Generate unique filename
    file_extension = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{file_extension}"
    file_path = uploads_dir / filename
    
    # Save file
    content = await file.read()
    with open(file_path, "wb") as f:
        f.write(content)
    
    # Return URL
    return f"/uploads/{filename}"

# ============================================================================
# ADMIN ROUTES
# ============================================================================

@api_router.post("/admin/login", response_model=TokenResponse)
async def admin_login(login_data: AdminLogin):
    """Admin login"""
    admin = await authenticate_admin(login_data.username, login_data.password)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": admin["id"], "type": "admin"},
        expires_delta=access_token_expires
    )
    
    return TokenResponse(
        access_token=access_token,
        expires_in=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user_info={
            "id": admin["id"],
            "username": admin["username"],
            "email": admin["email"],
            "type": "admin"
        }
    )

@api_router.get("/admin/verify")
async def verify_admin(current_admin: dict = Depends(get_current_admin)):
    """Verify admin token"""
    return {"valid": True, "admin": current_admin}

@api_router.get("/admin/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(current_admin: dict = Depends(get_current_admin)):
    """Get dashboard statistics"""
    total_users = await users_collection.count_documents({})
    pending_users = await users_collection.count_documents({"status": "pending"})
    total_contacts = await contacts_collection.count_documents({})
    new_contacts = await contacts_collection.count_documents({"status": "new"})
    total_jobs = await jobs_collection.count_documents({})
    active_jobs = await jobs_collection.count_documents({"status": "active"})
    total_applications = await job_applications_collection.count_documents({})
    new_applications = await job_applications_collection.count_documents({"status": "submitted"})
    total_products = await products_collection.count_documents({})
    active_products = await products_collection.count_documents({"is_active": True})
    
    return DashboardStats(
        total_users=total_users,
        pending_users=pending_users,
        total_contacts=total_contacts,
        new_contacts=new_contacts,
        total_jobs=total_jobs,
        active_jobs=active_jobs,
        total_applications=total_applications,
        new_applications=new_applications,
        total_products=total_products,
        active_products=active_products
    )

# ============================================================================
# PRODUCT ROUTES
# ============================================================================

@api_router.get("/products", response_model=List[Product])
async def get_products(active_only: bool = True):
    """Get all products"""
    query = {"is_active": True} if active_only else {}
    products = await products_collection.find(query).sort("sort_order", 1).to_list(100)
    return [Product(**product) for product in products]

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    """Get single product"""
    product = await products_collection.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return Product(**product)

@api_router.get("/team", response_model=List[TeamMember])
async def get_team_members():
    """Get all active team members"""
    team_members = await team_members_collection.find({"is_active": True}).sort("sort_order", 1).to_list(100)
    return [TeamMember(**member) for member in team_members]

@api_router.post("/admin/products", response_model=Product)
async def create_product(
    product: ProductCreate,
    current_admin: dict = Depends(get_current_admin)
):
    """Create new product (Admin only)"""
    new_product = Product(**product.dict())
    await products_collection.insert_one(new_product.dict())
    return new_product

@api_router.put("/admin/products/{product_id}", response_model=Product)
async def update_product(
    product_id: str,
    product_update: ProductUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update product (Admin only)"""
    product = await products_collection.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = {k: v for k, v in product_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await products_collection.update_one({"id": product_id}, {"$set": update_data})
    updated_product = await products_collection.find_one({"id": product_id})
    return Product(**updated_product)

@api_router.delete("/admin/products/{product_id}")
async def delete_product(
    product_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete product (Admin only)"""
    result = await products_collection.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product deleted successfully"}

@api_router.post("/admin/products/{product_id}/upload-image")
async def upload_product_image(
    product_id: str,
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload product image"""
    product = await products_collection.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Delete old image if exists
    if product.get("image_url"):
        delete_file(product["image_url"])
    
    # Save new image
    image_url = await save_image(file)
    
    # Update product
    await products_collection.update_one(
        {"id": product_id},
        {"$set": {"image_url": image_url, "updated_at": datetime.utcnow()}}
    )
    
    return {"image_url": image_url}

@api_router.post("/admin/products/{product_id}/upload-video")
async def upload_product_video(
    product_id: str,
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload product video"""
    product = await products_collection.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Delete old video if exists
    if product.get("video_url"):
        delete_file(product["video_url"])
    
    # Save new video
    video_url = await save_video(file)
    
    # Update product
    await products_collection.update_one(
        {"id": product_id},
        {"$set": {"video_url": video_url, "updated_at": datetime.utcnow()}}
    )
    
    return {"video_url": video_url}

@api_router.post("/admin/products/{product_id}/upload-thumbnail")
async def upload_product_thumbnail(
    product_id: str,
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload product video thumbnail"""
    product = await products_collection.find_one({"id": product_id})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Delete old thumbnail if exists
    if product.get("thumbnail_url"):
        delete_file(product["thumbnail_url"])
    
    # Save new thumbnail
    thumbnail_url = await save_image(file)
    
    # Update product
    await products_collection.update_one(
        {"id": product_id},
        {"$set": {"thumbnail_url": thumbnail_url, "updated_at": datetime.utcnow()}}
    )
    
    return {"thumbnail_url": thumbnail_url}

# ============================================================================
# USER ROUTES (Trial Registration System)
# ============================================================================

@api_router.post("/register", response_model=MessageResponse)
async def register_user(user_data: UserRegister):
    """User registration for trial"""
    # Check if user already exists
    existing_user = await users_collection.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    password_hash = get_password_hash(user_data.password)
    new_user = User(
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        email=user_data.email,
        company=user_data.company,
        phone=user_data.phone,
        password_hash=password_hash,
        status=UserStatus.PENDING
    )
    
    await users_collection.insert_one(new_user.dict())
    
    # Send notification email
    await send_user_registration_notification(new_user)
    
    return MessageResponse(
        success=True,
        message="Registration successful! Your account is pending approval."
    )

@api_router.post("/login", response_model=TokenResponse)
async def user_login(login_data: UserLogin):
    """User login"""
    user = await authenticate_user(login_data.email, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials or account not approved"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user["id"], "type": "user"},
        expires_delta=access_token_expires
    )
    
    return TokenResponse(
        access_token=access_token,
        expires_in=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        user_info={
            "id": user["id"],
            "email": user["email"],
            "first_name": user["first_name"],
            "last_name": user["last_name"],
            "company": user["company"],
            "status": user["status"],
            "type": "user"
        }
    )

@api_router.get("/admin/users", response_model=List[User])
async def get_users(
    status: Optional[UserStatus] = None,
    current_admin: dict = Depends(get_current_admin)
):
    """Get all users (Admin only)"""
    query = {"status": status} if status else {}
    users = await users_collection.find(query).sort("created_at", -1).to_list(1000)
    return [User(**user) for user in users]

# ---------------------------------------------------------------------------
# AUTH CUSTOMERS (JWT-based users) for subscriptions management
# ---------------------------------------------------------------------------
@api_router.get("/admin/customers")
async def get_auth_customers(current_admin: dict = Depends(get_current_admin)):
    """List authentication users with active products/services (Admin only)"""
    customers = await auth_users_collection.find({}).sort("created_at", -1).to_list(1000)
    # stringify _id
    for c in customers:
        c["_id"] = str(c.get("_id"))
    return customers

@api_router.put("/admin/customers/{customer_id}/subscriptions")
async def set_auth_customer_subscriptions(
    customer_id: str,
    payload: dict,
    current_admin: dict = Depends(get_current_admin)
):
    """Set products/services for a specific auth customer (Admin only)"""
    products = payload.get("products", [])
    services = payload.get("services", [])
    from bson import ObjectId
    try:
        object_id = ObjectId(customer_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid customer id")

    result = await auth_users_collection.update_one(
        {"_id": object_id},
        {"$set": {"active_products": products, "active_services": services, "updated_at": datetime.utcnow()}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Customer not found")
    return {"message": "Subscriptions updated"}

# ---------------------------------------------------------------------------
# PAYMENT ENDPOINTS
# ---------------------------------------------------------------------------
@api_router.post("/payments/create-order")
async def create_payment_order(
    product_data: dict,
    user_data: dict,
    amount: int,
    current_user: dict = Depends(get_current_user)
):
    """Create Razorpay order for payment"""
    try:
        order_data = {
            'amount': amount,
            'currency': 'INR',
            'receipt': f"order_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}",
            'notes': {
                'product_id': product_data.get('id'),
                'product_title': product_data.get('title'),
                'user_id': current_user.user_id,
                'user_email': current_user.email
            }
        }
        
        order = razorpay_client.order.create(data=order_data)
        return {"id": order['id'], "amount": order['amount'], "currency": order['currency']}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Order creation failed: {str(e)}")

@api_router.post("/payments/verify")
async def verify_payment(
    razorpay_payment_id: str,
    razorpay_order_id: str,
    razorpay_signature: str,
    product: dict,
    user: dict,
    current_user: dict = Depends(get_current_user)
):
    """Verify Razorpay payment signature"""
    try:
        # Verify signature
        body = f"{razorpay_order_id}|{razorpay_payment_id}"
        signature = hmac.new(
            RAZORPAY_KEY_SECRET.encode(),
            body.encode(),
            hashlib.sha256
        ).hexdigest()
        
        if signature != razorpay_signature:
            raise HTTPException(status_code=400, detail="Invalid signature")
        
        # Create order record
        order_id = f"order_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}"
        order_record = {
            "order_id": order_id,
            "razorpay_payment_id": razorpay_payment_id,
            "razorpay_order_id": razorpay_order_id,
            "product": product,
            "user_id": current_user.get('_id'),
            "amount": product.get('amount', 299900),
            "status": "completed",
            "created_at": datetime.utcnow()
        }
        
        # Save to orders collection (create if doesn't exist)
        orders_collection = db.orders
        await orders_collection.insert_one(order_record)
        
        # Update user subscriptions
        product_key = product.get('id', 'crm')
        await auth_users_collection.update_one(
            {"_id": ObjectId(current_user.get('_id'))},
            {"$addToSet": {"active_products": {"key": product_key, "name": product.get('title'), "status": "active"}}}
        )
        
        return {"order_id": order_id, "status": "success"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Payment verification failed: {str(e)}")

@api_router.put("/admin/users/{user_id}/approve")
async def approve_user(
    user_id: str,
    trial_days: int = 30,
    current_admin: dict = Depends(get_current_admin)
):
    """Approve user trial (Admin only)"""
    user = await users_collection.find_one({"id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    trial_start = datetime.utcnow()
    trial_end = trial_start + timedelta(days=trial_days)
    
    await users_collection.update_one(
        {"id": user_id},
        {"$set": {
            "status": UserStatus.APPROVED,
            "trial_start_date": trial_start,
            "trial_end_date": trial_end,
            "updated_at": datetime.utcnow()
        }}
    )
    
    # Send approval email
    updated_user = await users_collection.find_one({"id": user_id})
    await send_user_approval_email(User(**updated_user))
    
    return {"message": "User approved successfully"}

@api_router.put("/admin/users/{user_id}/reject")
async def reject_user(
    user_id: str,
    reason: str = "",
    current_admin: dict = Depends(get_current_admin)
):
    """Reject user trial (Admin only)"""
    user = await users_collection.find_one({"id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    await users_collection.update_one(
        {"id": user_id},
        {"$set": {
            "status": UserStatus.REJECTED,
            "notes": reason,
            "updated_at": datetime.utcnow()
        }}
    )
    
    # Send rejection email
    await send_user_rejection_email(User(**user), reason)
    
    return {"message": "User rejected successfully"}

# ============================================================================
# CONTACT ROUTES
# ============================================================================

@api_router.post("/contact", response_model=MessageResponse)
async def submit_contact(contact_data: ContactCreate):
    """Submit contact form"""
    new_contact = ContactSubmission(**contact_data.dict())
    await contacts_collection.insert_one(new_contact.dict())
    
    # Send notification email
    await send_contact_notification(new_contact)
    
    return MessageResponse(
        success=True,
        message="Thank you for contacting us! We'll get back to you soon."
    )

@api_router.get("/admin/contacts", response_model=List[ContactSubmission])
async def get_contacts(
    status: Optional[ContactStatus] = None,
    current_admin: dict = Depends(get_current_admin)
):
    """Get all contact submissions (Admin only)"""
    query = {"status": status} if status else {}
    contacts = await contacts_collection.find(query).sort("created_at", -1).to_list(1000)
    return [ContactSubmission(**contact) for contact in contacts]

@api_router.put("/admin/contacts/{contact_id}")
async def update_contact_status(
    contact_id: str,
    contact_update: ContactUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update contact status (Admin only)"""
    result = await contacts_collection.update_one(
        {"id": contact_id},
        {"$set": {**contact_update.dict(exclude_unset=True), "updated_at": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"message": "Contact updated successfully"}

# ============================================================================
# JOB ROUTES
# ============================================================================

@api_router.get("/jobs", response_model=List[Job])
async def get_jobs(active_only: bool = True):
    """Get all jobs"""
    query = {"status": "active"} if active_only else {}
    jobs = await jobs_collection.find(query).sort("created_at", -1).to_list(100)
    return [Job(**job) for job in jobs]

@api_router.get("/jobs/{job_id}", response_model=Job)
async def get_job(job_id: str):
    """Get single job"""
    job = await jobs_collection.find_one({"id": job_id})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return Job(**job)

@api_router.post("/admin/jobs", response_model=Job)
async def create_job(
    job: JobCreate,
    current_admin: dict = Depends(get_current_admin)
):
    """Create new job (Admin only)"""
    new_job = Job(**job.dict())
    await jobs_collection.insert_one(new_job.dict())
    return new_job

@api_router.put("/admin/jobs/{job_id}", response_model=Job)
async def update_job(
    job_id: str,
    job_update: JobUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update job (Admin only)"""
    job = await jobs_collection.find_one({"id": job_id})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    update_data = {k: v for k, v in job_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await jobs_collection.update_one({"id": job_id}, {"$set": update_data})
    updated_job = await jobs_collection.find_one({"id": job_id})
    return Job(**updated_job)

@api_router.delete("/admin/jobs/{job_id}")
async def delete_job(
    job_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete job (Admin only)"""
    result = await jobs_collection.delete_one({"id": job_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Job not found")
    return {"message": "Job deleted successfully"}

# ============================================================================
# JOB APPLICATION ROUTES
# ============================================================================

@api_router.post("/jobs/{job_id}/apply")
async def apply_for_job(
    job_id: str,
    first_name: str = Form(...),
    last_name: str = Form(...),
    email: str = Form(...),
    phone: str = Form(...),
    cover_letter: str = Form(...),
    resume: UploadFile = File(...)
):
    """Apply for a job"""
    # Check if job exists
    job = await jobs_collection.find_one({"id": job_id})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Save resume file
    resume_url = await save_resume(resume)
    
    # Create application
    application = JobApplication(
        job_id=job_id,
        first_name=first_name,
        last_name=last_name,
        email=email,
        phone=phone,
        cover_letter=cover_letter,
        resume_url=resume_url
    )
    
    await job_applications_collection.insert_one(application.dict())
    
    # Send notification email
    await send_job_application_notification(application, Job(**job))
    
    return MessageResponse(
        success=True,
        message="Application submitted successfully! We'll review it and get back to you."
    )

@api_router.get("/admin/applications", response_model=List[JobApplication])
async def get_applications(
    job_id: Optional[str] = None,
    status: Optional[ApplicationStatus] = None,
    current_admin: dict = Depends(get_current_admin)
):
    """Get all job applications (Admin only)"""
    query = {}
    if job_id:
        query["job_id"] = job_id
    if status:
        query["status"] = status
    
    applications = await job_applications_collection.find(query).sort("created_at", -1).to_list(1000)
    return [JobApplication(**app) for app in applications]

@api_router.put("/admin/applications/{application_id}")
async def update_application_status(
    application_id: str,
    application_update: JobApplicationUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update application status (Admin only)"""
    result = await job_applications_collection.update_one(
        {"id": application_id},
        {"$set": {**application_update.dict(exclude_unset=True), "updated_at": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Application updated successfully"}

@api_router.get("/admin/applications/{application_id}/resume")
async def download_resume(
    application_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Download resume file (Admin only)"""
    application = await job_applications_collection.find_one({"id": application_id})
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    resume_path = application["resume_url"].replace("/uploads/", "/app/backend/uploads/")
    if not os.path.exists(resume_path):
        raise HTTPException(status_code=404, detail="Resume file not found")
    
    return FileResponse(
        path=resume_path,
        filename=f"{application['first_name']}_{application['last_name']}_resume.pdf",
        media_type='application/pdf'
    )

# ============================================================================
# TESTIMONIAL ROUTES  
# ============================================================================

@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials(approved_only: bool = True):
    """Get all testimonials"""
    query = {"is_approved": True, "is_visible": True} if approved_only else {}
    testimonials = await testimonials_collection.find(query).sort("created_at", -1).to_list(100)
    return [Testimonial(**testimonial) for testimonial in testimonials]

@api_router.post("/admin/testimonials", response_model=Testimonial)
async def create_testimonial(
    testimonial: TestimonialCreate,
    current_admin: dict = Depends(get_current_admin)
):
    """Create new testimonial (Admin only)"""
    new_testimonial = Testimonial(**testimonial.dict())
    await testimonials_collection.insert_one(new_testimonial.dict())
    return new_testimonial

@api_router.put("/admin/testimonials/{testimonial_id}")
async def update_testimonial(
    testimonial_id: str,
    testimonial_update: TestimonialUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update testimonial (Admin only)"""
    result = await testimonials_collection.update_one(
        {"id": testimonial_id},
        {"$set": {**testimonial_update.dict(exclude_unset=True), "updated_at": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return {"message": "Testimonial updated successfully"}

@api_router.delete("/admin/testimonials/{testimonial_id}")
async def delete_testimonial(
    testimonial_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete testimonial (Admin only)"""
    result = await testimonials_collection.delete_one({"id": testimonial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return {"message": "Testimonial deleted successfully"}

# ============================================================================
# JOB APPLICATION ROUTES (UPDATED)
# ============================================================================

@api_router.post("/jobs/{job_id}/apply", response_model=MessageResponse)
async def apply_for_job(job_id: str, application: JobApplicationCreate):
    """Apply for a job"""
    # Check if job exists and is active
    job = await jobs_collection.find_one({"id": job_id, "status": "active"})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found or not active")
    
    # Check if user already applied
    existing_application = await job_applications_collection.find_one({
        "job_id": job_id,
        "email": application.email
    })
    if existing_application:
        raise HTTPException(status_code=400, detail="You have already applied for this job")
    
    # Create application
    new_application = JobApplication(**application.dict())
    await job_applications_collection.insert_one(new_application.dict())
    
    # Send notification email
    await send_job_application_notification(new_application, job["title"])
    
    return MessageResponse(
        success=True,
        message="Application submitted successfully! We'll review your application and get back to you."
    )

@api_router.put("/admin/applications/{application_id}")
async def update_application_status(
    application_id: str,
    application_update: JobApplicationUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update application status (Admin only)"""
    result = await job_applications_collection.update_one(
        {"id": application_id},
        {"$set": {**application_update.dict(exclude_unset=True), "updated_at": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Application updated successfully"}

# ============================================================================
# COMPANY SETTINGS ROUTES
# ============================================================================

@api_router.get("/company", response_model=CompanySettings)
async def get_company_settings():
    """Get company settings"""
    settings = await company_settings_collection.find_one({})
    if not settings:
        raise HTTPException(status_code=404, detail="Company settings not found")
    return CompanySettings(**settings)

@api_router.put("/admin/company", response_model=CompanySettings)
async def update_company_settings(
    settings_update: CompanySettingsUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update company settings (Admin only)"""
    update_data = {k: v for k, v in settings_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    result = await company_settings_collection.update_one(
        {},
        {"$set": update_data}
    )
    
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Company settings not found")
    
    updated_settings = await company_settings_collection.find_one({})
    return CompanySettings(**updated_settings)

# ============================================================================
# STATISTICS ROUTES
# ============================================================================

@api_router.get("/statistics", response_model=List[Statistic])
async def get_statistics(visible_only: bool = True):
    """Get all statistics"""
    query = {"is_visible": True} if visible_only else {}
    statistics = await statistics_collection.find(query).sort("sort_order", 1).to_list(100)
    return [Statistic(**stat) for stat in statistics]

@api_router.post("/admin/statistics", response_model=Statistic)
async def create_statistic(
    statistic: StatisticCreate,
    current_admin: dict = Depends(get_current_admin)
):
    """Create new statistic (Admin only)"""
    new_statistic = Statistic(**statistic.dict())
    await statistics_collection.insert_one(new_statistic.dict())
    return new_statistic

@api_router.put("/admin/statistics/{stat_id}")
async def update_statistic(
    stat_id: str,
    stat_update: StatisticUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update statistic (Admin only)"""
    result = await statistics_collection.update_one(
        {"id": stat_id},
        {"$set": {**stat_update.dict(exclude_unset=True), "updated_at": datetime.utcnow()}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Statistic not found")
    return {"message": "Statistic updated successfully"}

@api_router.delete("/admin/statistics/{stat_id}")
async def delete_statistic(
    stat_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete statistic (Admin only)"""
    result = await statistics_collection.delete_one({"id": stat_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Statistic not found")
    return {"message": "Statistic deleted successfully"}

# Team Member Endpoints
@api_router.get("/admin/team", response_model=List[TeamMember])
async def get_team_members(
    current_admin: dict = Depends(get_current_admin)
):
    """Get all team members (Admin only)"""
    cursor = team_members_collection.find({"is_active": True}).sort("sort_order", 1)
    team_members = await cursor.to_list(length=None)
    return team_members

@api_router.post("/admin/team", response_model=TeamMember)
async def create_team_member(
    team_member: TeamMemberCreate,
    current_admin: dict = Depends(get_current_admin)
):
    """Create team member (Admin only)"""
    team_member_dict = team_member.dict()
    team_member_dict["created_at"] = datetime.utcnow()
    team_member_dict["updated_at"] = datetime.utcnow()
    
    result = await team_members_collection.insert_one(team_member_dict)
    team_member_dict["id"] = str(result.inserted_id)
    team_member_dict["_id"] = str(result.inserted_id)
    return team_member_dict

@api_router.put("/admin/team/{member_id}", response_model=TeamMember)
async def update_team_member(
    member_id: str,
    team_member: TeamMemberUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update team member (Admin only)"""
    update_data = {k: v for k, v in team_member.dict().items() if v is not None}
    if update_data:
        update_data["updated_at"] = datetime.utcnow()
        # Try to update by id first, then by _id
        result = await team_members_collection.update_one(
            {"id": member_id}, 
            {"$set": update_data}
        )
        if result.matched_count == 0:
            result = await team_members_collection.update_one(
                {"_id": member_id}, 
                {"$set": update_data}
            )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Team member not found")
    
    # Try to find by id first, then by _id
    updated_member = await team_members_collection.find_one({"id": member_id})
    if not updated_member:
        updated_member = await team_members_collection.find_one({"_id": member_id})
    if not updated_member:
        raise HTTPException(status_code=404, detail="Team member not found")
    return updated_member

@api_router.delete("/admin/team/{member_id}")
async def delete_team_member(
    member_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete team member (Admin only)"""
    # Try to delete by id first, then by _id
    result = await team_members_collection.delete_one({"id": member_id})
    if result.deleted_count == 0:
        result = await team_members_collection.delete_one({"_id": member_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Team member not found")
    return {"message": "Team member deleted successfully"}

@api_router.post("/admin/team/{member_id}/upload-image")
async def upload_team_member_image(
    member_id: str,
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload team member image (Admin only)"""
    # Validate file
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    if not validate_image_file(file):
        raise HTTPException(status_code=400, detail="Invalid image file")
    
    # Get current team member
    team_member = await team_members_collection.find_one({"id": member_id})
    if not team_member:
        team_member = await team_members_collection.find_one({"_id": member_id})
    if not team_member:
        raise HTTPException(status_code=404, detail="Team member not found")
    
    # Delete old image if exists
    if team_member.get("image_url"):
        old_image_path = ROOT_DIR / "uploads" / team_member["image_url"].split("/")[-1]
        if old_image_path.exists():
            old_image_path.unlink()
    
    # Save new image
    image_url = await save_image(file)
    
    # Update team member
    result = await team_members_collection.update_one(
        {"id": member_id}, 
        {"$set": {"image_url": image_url, "updated_at": datetime.utcnow()}}
    )
    if result.matched_count == 0:
        await team_members_collection.update_one(
            {"_id": member_id}, 
            {"$set": {"image_url": image_url, "updated_at": datetime.utcnow()}}
        )
    
    return {"message": "Image uploaded successfully", "image_url": image_url}

# ============================================================================
# CONTACT MESSAGE ROUTES
# ============================================================================

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(contact_message: ContactMessageCreate):
    """Create a new contact message"""
    contact_message_dict = contact_message.dict()
    contact_message_dict["created_at"] = datetime.utcnow()
    contact_message_dict["updated_at"] = datetime.utcnow()
    contact_message_dict["status"] = "new"
    
    result = await contact_messages_collection.insert_one(contact_message_dict)
    contact_message_dict["id"] = str(result.inserted_id)
    return contact_message_dict

@api_router.get("/admin/contact-messages", response_model=List[ContactMessage])
async def get_contact_messages(
    current_admin: dict = Depends(get_current_admin)
):
    """Get all contact messages (Admin only)"""
    cursor = contact_messages_collection.find({}).sort("created_at", -1)
    contact_messages = await cursor.to_list(length=None)
    return contact_messages

@api_router.put("/admin/contact-messages/{message_id}", response_model=ContactMessage)
async def update_contact_message(
    message_id: str,
    contact_message: ContactMessageUpdate,
    current_admin: dict = Depends(get_current_admin)
):
    """Update contact message status (Admin only)"""
    update_data = {k: v for k, v in contact_message.dict().items() if v is not None}
    if update_data:
        update_data["updated_at"] = datetime.utcnow()
        result = await contact_messages_collection.update_one(
            {"id": message_id}, 
            {"$set": update_data}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact message not found")
    
    updated_message = await contact_messages_collection.find_one({"id": message_id})
    if not updated_message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    return updated_message

@api_router.delete("/admin/contact-messages/{message_id}")
async def delete_contact_message(
    message_id: str,
    current_admin: dict = Depends(get_current_admin)
):
    """Delete contact message (Admin only)"""
    result = await contact_messages_collection.delete_one({"id": message_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact message not found")
    return {"message": "Contact message deleted successfully"}

# ============================================================================
# FILE UPLOAD ROUTES
# ============================================================================

@api_router.post("/upload/image")
async def upload_image(
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload image (Admin only)"""
    image_url = await save_image(file)
    return {"image_url": image_url}

@api_router.post("/upload/file")
async def upload_file(
    file: UploadFile = File(...),
    current_admin: dict = Depends(get_current_admin)
):
    """Upload file (Admin only)"""
    file_url = await save_document(file)
    return {"file_url": file_url}

# ============================================================================
# HEALTH CHECK ROUTES (UPDATED)
# ============================================================================

@api_router.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "Cortex AI Technologies API",
        "version": "1.0.0",
        "status": "healthy",
        "timestamp": datetime.utcnow()
    }

@api_router.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Test database connection
        await products_collection.find_one({})
        return {
            "status": "healthy",
            "database": "connected",
            "timestamp": datetime.utcnow()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database connection failed: {str(e)}")

# ============================================================================
# MIDDLEWARE AND APP SETUP
# ============================================================================

# Include the router in the main app
app.include_router(api_router)
app.include_router(auth_router)

# Add CORS middleware
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:4001").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Cortex AI Technologies API", "version": "1.0.0"}

# ============================================================================
# APP INITIALIZATION
# ============================================================================

# Lifespan events are now handled in the FastAPI app creation above

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8001))  # Use port 8001 for AWS
    uvicorn.run(app, host="0.0.0.0", port=port)
