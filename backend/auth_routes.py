from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from typing import Dict, Any
from auth_models import (
    UserCreate, UserLogin, OTPRequest, OTPVerify, 
    Token, UserProfile, UserUpdate, PasswordReset, PasswordResetConfirm
)
from auth_service import AuthService
from database import auth_users_collection, otp_verification_collection
from typing import List

# Create router
auth_router = APIRouter(prefix="/auth", tags=["Authentication"])

# Security
security = HTTPBearer()

# Initialize auth service
auth_service = AuthService(None)  # Will be initialized with database

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict[str, Any]:
    """Get current authenticated user from JWT token"""
    token = credentials.credentials
    token_data = auth_service.verify_token(token)
    return token_data

@auth_router.post("/register", response_model=Dict[str, Any])
async def register(user_data: UserCreate):
    """Register a new user"""
    try:
        result = await auth_service.create_user(user_data)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.post("/login", response_model=Token)
async def login(login_data: UserLogin):
    """Login user and return JWT token"""
    try:
        token = await auth_service.authenticate_user(login_data)
        return token
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )

@auth_router.post("/verify-otp", response_model=Dict[str, Any])
async def verify_otp(verify_data: OTPVerify):
    """Verify OTP for email or mobile"""
    try:
        result = await auth_service.verify_otp(verify_data)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.post("/resend-otp", response_model=Dict[str, Any])
async def resend_otp(request_data: OTPRequest):
    """Resend OTP for verification"""
    try:
        result = await auth_service.resend_otp(request_data)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.get("/profile", response_model=UserProfile)
async def get_profile(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Get current user profile"""
    try:
        profile = await auth_service.get_user_profile(current_user.user_id)
        return profile
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e)
        )

@auth_router.get("/subscriptions", response_model=Dict[str, Any])
async def get_subscriptions(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Get active products/services for the current user"""
    try:
        result = await auth_service.get_user_subscriptions(current_user.user_id)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e)
        )

@auth_router.post("/subscriptions/set", response_model=Dict[str, Any])
async def set_subscriptions(
    payload: Dict[str, Any],
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Set active products/services for the current user.
    Expected body: { "products": [...], "services": [...] }
    """
    try:
        products = payload.get("products", [])
        services = payload.get("services", [])
        result = await auth_service.set_user_subscriptions(current_user.user_id, products, services)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.put("/profile", response_model=Dict[str, Any])
async def update_profile(
    update_data: UserUpdate,
    current_user: Dict[str, Any] = Depends(get_current_user)
):
    """Update current user profile"""
    try:
        result = await auth_service.update_user_profile(current_user.user_id, update_data.dict(exclude_unset=True))
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.post("/forgot-password", response_model=Dict[str, Any])
async def forgot_password(reset_data: PasswordReset):
    """Send password reset OTP"""
    try:
        # Check if user exists
        user = await auth_users_collection.find_one({"email": reset_data.email})
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        # Generate and send OTP
        otp = auth_service.generate_otp()
        await auth_service.store_otp(reset_data.email, None, otp, "password_reset")
        await auth_service.send_email_otp(reset_data.email, otp)
        
        return {"message": "Password reset OTP sent to your email"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.post("/reset-password", response_model=Dict[str, Any])
async def reset_password(reset_data: PasswordResetConfirm):
    """Reset password using OTP"""
    try:
        # Verify OTP
        otp_record = await otp_verification_collection.find_one({
            "otp_code": reset_data.token,
            "verification_type": "password_reset",
            "is_used": False
        })
        
        if not otp_record:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired OTP"
            )
        
        # Hash new password
        password_hash = auth_service.hash_password(reset_data.new_password)
        
        # Update user password
        await auth_users_collection.update_one(
            {"email": otp_record["email"]},
            {"$set": {"password_hash": password_hash}}
        )
        
        # Mark OTP as used
        await otp_verification_collection.update_one(
            {"_id": otp_record["_id"]},
            {"$set": {"is_used": True}}
        )
        
        return {"message": "Password reset successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@auth_router.get("/dashboard-stats", response_model=Dict[str, Any])
async def get_dashboard_stats(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Get dashboard statistics (admin only)"""
    if current_user.role not in ["admin", "super_admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. Admin privileges required."
        )
    
    try:
        stats = await auth_service.get_dashboard_stats()
        return stats
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@auth_router.get("/verify-token")
async def verify_token(current_user: Dict[str, Any] = Depends(get_current_user)):
    """Verify JWT token validity"""
    return {
        "valid": True,
        "user": {
            "id": current_user.user_id,
            "email": current_user.email,
            "role": current_user.role
        }
    }
