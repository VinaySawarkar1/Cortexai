from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum
import uuid

# Enums
class UserStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"
    ACTIVE = "active"
    INACTIVE = "inactive"

class ContactStatus(str, Enum):
    NEW = "new"
    CONTACTED = "contacted"
    CONVERTED = "converted"
    CLOSED = "closed"

class JobStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    CLOSED = "closed"

class ApplicationStatus(str, Enum):
    SUBMITTED = "submitted"
    REVIEWING = "reviewing"
    SHORTLISTED = "shortlisted"
    INTERVIEWED = "interviewed"
    HIRED = "hired"
    REJECTED = "rejected"

# Base Models
class BaseDocument(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Admin Models
class Admin(BaseDocument):
    username: str
    email: EmailStr
    password_hash: str
    is_active: bool = True

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

# Product Models
class Product(BaseDocument):
    title: str
    description: str
    features: List[str]
    pricing: str
    icon: str
    color: str
    bg_color: str
    category: str
    is_active: bool = True
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    sort_order: int = 0

class ProductCreate(BaseModel):
    title: str
    description: str
    features: List[str]
    pricing: str
    icon: str
    color: str
    bg_color: str
    category: str
    is_active: bool = True
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    sort_order: int = 0

class ProductUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    features: Optional[List[str]] = None
    pricing: Optional[str] = None
    icon: Optional[str] = None
    color: Optional[str] = None
    bg_color: Optional[str] = None
    category: Optional[str] = None
    is_active: Optional[bool] = None
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    thumbnail_url: Optional[str] = None
    sort_order: Optional[int] = None

# User Models (for trial registrations)
class User(BaseDocument):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    password_hash: str
    status: UserStatus = UserStatus.PENDING
    trial_start_date: Optional[datetime] = None
    trial_end_date: Optional[datetime] = None
    notes: Optional[str] = None

class UserRegister(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    status: Optional[UserStatus] = None
    notes: Optional[str] = None
    trial_start_date: Optional[datetime] = None
    trial_end_date: Optional[datetime] = None

# Contact Models
class ContactSubmission(BaseDocument):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str
    status: ContactStatus = ContactStatus.NEW
    admin_notes: Optional[str] = None

class ContactCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str

class ContactUpdate(BaseModel):
    status: Optional[ContactStatus] = None
    admin_notes: Optional[str] = None

# Testimonial Models
class Testimonial(BaseDocument):
    name: str
    position: str
    company: str
    rating: int = Field(ge=1, le=5)
    testimonial: str
    results: Dict[str, str]  # {"metric": "150%", "description": "Increase in Sales"}
    is_approved: bool = False
    is_visible: bool = True
    image_url: Optional[str] = None

class TestimonialCreate(BaseModel):
    name: str
    position: str
    company: str
    rating: int = Field(ge=1, le=5)
    testimonial: str
    results: Dict[str, str]
    is_approved: bool = False
    is_visible: bool = True
    image_url: Optional[str] = None

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    position: Optional[str] = None
    company: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    testimonial: Optional[str] = None
    results: Optional[Dict[str, str]] = None
    is_approved: Optional[bool] = None
    is_visible: Optional[bool] = None
    image_url: Optional[str] = None

# Job Models
class Job(BaseDocument):
    title: str
    department: str
    location: str
    job_type: str  # full-time, part-time, contract, remote
    experience_level: str  # entry, mid, senior, executive
    description: str
    requirements: List[str]
    responsibilities: List[str]
    benefits: Optional[List[str]] = None
    salary_range: Optional[str] = None
    status: JobStatus = JobStatus.ACTIVE
    application_deadline: Optional[datetime] = None

class JobCreate(BaseModel):
    title: str
    department: str
    location: str
    job_type: str
    experience_level: str
    description: str
    requirements: List[str]
    responsibilities: List[str]
    benefits: Optional[List[str]] = None
    salary_range: Optional[str] = None
    status: JobStatus = JobStatus.ACTIVE
    application_deadline: Optional[datetime] = None

class JobUpdate(BaseModel):
    title: Optional[str] = None
    department: Optional[str] = None
    location: Optional[str] = None
    job_type: Optional[str] = None
    experience_level: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[List[str]] = None
    responsibilities: Optional[List[str]] = None
    benefits: Optional[List[str]] = None
    salary_range: Optional[str] = None
    status: Optional[JobStatus] = None
    application_deadline: Optional[datetime] = None

# Job Application Models
class JobApplication(BaseDocument):
    job_id: str
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    cover_letter: str
    resume_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    experience_years: int
    current_company: Optional[str] = None
    current_position: Optional[str] = None
    expected_salary: Optional[str] = None
    availability: Optional[str] = None
    status: ApplicationStatus = ApplicationStatus.SUBMITTED
    admin_notes: Optional[str] = None

class JobApplicationCreate(BaseModel):
    job_id: str
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    cover_letter: str
    resume_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    experience_years: int
    current_company: Optional[str] = None
    current_position: Optional[str] = None
    expected_salary: Optional[str] = None
    availability: Optional[str] = None

class JobApplicationUpdate(BaseModel):
    status: Optional[ApplicationStatus] = None
    admin_notes: Optional[str] = None

# Company Settings Models
class CompanySettings(BaseDocument):
    company_name: str
    tagline: str
    description: str
    logo_url: Optional[str] = None
    contact_phone: str
    contact_email: EmailStr
    address: str
    social_facebook: Optional[str] = None
    social_twitter: Optional[str] = None
    social_linkedin: Optional[str] = None
    social_instagram: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    analytics_code: Optional[str] = None

class CompanySettingsUpdate(BaseModel):
    company_name: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    logo_url: Optional[str] = None
    contact_phone: Optional[str] = None
    contact_email: Optional[EmailStr] = None
    address: Optional[str] = None
    social_facebook: Optional[str] = None
    social_twitter: Optional[str] = None
    social_linkedin: Optional[str] = None
    social_instagram: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    analytics_code: Optional[str] = None

# Statistics Models
class Statistic(BaseDocument):
    metric: str
    label: str
    icon: str
    color: str
    sort_order: int = 0
    is_visible: bool = True

class StatisticCreate(BaseModel):
    metric: str
    label: str
    icon: str
    color: str
    sort_order: int = 0
    is_visible: bool = True

class StatisticUpdate(BaseModel):
    metric: Optional[str] = None
    label: Optional[str] = None
    icon: Optional[str] = None
    color: Optional[str] = None
    sort_order: Optional[int] = None
    is_visible: Optional[bool] = None

# Team Member Models
class TeamMember(BaseDocument):
    name: str
    role: str
    description: str
    image_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    email: Optional[EmailStr] = None
    sort_order: int = 0
    is_active: bool = True

class TeamMemberCreate(BaseModel):
    name: str
    role: str
    description: str
    image_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    email: Optional[EmailStr] = None
    sort_order: int = 0
    is_active: bool = True

class TeamMemberUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    email: Optional[EmailStr] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None

# Response Models
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user_info: Dict[str, Any]

class MessageResponse(BaseModel):
    success: bool
    message: str
    data: Optional[Dict[str, Any]] = None

# Dashboard Models
class DashboardStats(BaseModel):
    total_users: int
    pending_users: int
    total_contacts: int
    new_contacts: int
    total_jobs: int
    active_jobs: int
    total_applications: int
    new_applications: int
    total_products: int
    active_products: int

# Contact Message Models
class ContactMessage(BaseDocument):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str
    status: str = "new"  # new, read, replied
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ContactMessageCreate(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str

class ContactMessageUpdate(BaseModel):
    status: Optional[str] = None
    updated_at: Optional[datetime] = None