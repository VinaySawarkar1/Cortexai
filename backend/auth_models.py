from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    CUSTOMER = "customer"
    ADMIN = "admin"
    SUPER_ADMIN = "super_admin"

class UserStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING_VERIFICATION = "pending_verification"
    SUSPENDED = "suspended"

class AuthUser(BaseModel):
    id: Optional[str] = Field(alias="_id")
    email: EmailStr
    mobile: str
    password_hash: str
    first_name: str
    last_name: str
    role: UserRole = UserRole.CUSTOMER
    status: UserStatus = UserStatus.PENDING_VERIFICATION
    email_verified: bool = False
    mobile_verified: bool = False
    profile_picture: Optional[str] = None
    company_name: Optional[str] = None
    job_title: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None
    login_attempts: int = 0
    locked_until: Optional[datetime] = None

    class Config:
        populate_by_name = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class UserCreate(BaseModel):
    email: EmailStr
    mobile: str
    password: str
    first_name: str
    last_name: str
    company_name: Optional[str] = None
    job_title: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    company_name: Optional[str] = None
    job_title: Optional[str] = None
    profile_picture: Optional[str] = None

class PasswordReset(BaseModel):
    email: EmailStr

class PasswordResetConfirm(BaseModel):
    token: str
    new_password: str

class OTPVerification(BaseModel):
    id: Optional[str] = Field(alias="_id")
    email: Optional[EmailStr] = None
    mobile: Optional[str] = None
    otp_code: str
    verification_type: str  # "email" or "mobile"
    expires_at: datetime
    is_used: bool = False
    attempts: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class OTPRequest(BaseModel):
    email: Optional[EmailStr] = None
    mobile: Optional[str] = None
    verification_type: str  # "email" or "mobile"

class OTPVerify(BaseModel):
    email: Optional[EmailStr] = None
    mobile: Optional[str] = None
    otp_code: str
    verification_type: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int
    user: dict

class TokenData(BaseModel):
    user_id: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None

class DashboardStats(BaseModel):
    total_users: int
    active_users: int
    pending_verifications: int
    total_revenue: float
    monthly_revenue: float
    growth_rate: float

class UserProfile(BaseModel):
    id: str
    email: str
    mobile: str
    first_name: str
    last_name: str
    role: str
    status: str
    email_verified: bool
    mobile_verified: bool
    profile_picture: Optional[str] = None
    company_name: Optional[str] = None
    job_title: Optional[str] = None
    created_at: datetime
    last_login: Optional[datetime] = None
