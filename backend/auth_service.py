import os
import random
import string
import bcrypt
import jwt
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from bson import ObjectId
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from auth_models import (
    AuthUser, UserCreate, UserLogin, OTPVerification, 
    OTPRequest, OTPVerify, Token, TokenData, UserProfile
)
from database import auth_users_collection, otp_verification_collection
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# JWT Configuration
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

class AuthService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.auth_users = auth_users_collection
        self.otp_verification = otp_verification_collection
        # Expose OTPs in responses/logs for development or when sending fails
        self.expose_otps = os.getenv("EXPOSE_OTPS", "false").lower() in ("1", "true", "yes")

    def should_expose_otps(self) -> bool:
        """Return True if we should expose OTPs for development/testing.
        This is enabled via EXPOSE_OTPS env var, or when SMTP creds appear unset (placeholders).
        """
        if self.expose_otps:
            return True
        smtp_username = os.getenv("SMTP_USERNAME", "your-email@gmail.com")
        smtp_password = os.getenv("SMTP_PASSWORD", "your-app-password")
        # Heuristics: if defaults/placeholders are present, expose OTPs to allow testing
        if smtp_username in ("", "your-email@gmail.com") or smtp_password in ("", "your-app-password"):
            return True
        return False

    def hash_password(self, password: str) -> str:
        """Hash a password using bcrypt"""
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

    def verify_password(self, password: str, hashed_password: str) -> bool:
        """Verify a password against its hash"""
        return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))

    def generate_otp(self, length: int = 6) -> str:
        """Generate a random OTP"""
        return ''.join(random.choices(string.digits, k=length))

    def create_access_token(self, data: dict, expires_delta: Optional[timedelta] = None):
        """Create JWT access token"""
        to_encode = data.copy()
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt

    def verify_token(self, token: str) -> TokenData:
        """Verify and decode JWT token"""
        try:
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            user_id: str = payload.get("sub")
            email: str = payload.get("email")
            role: str = payload.get("role")
            
            if user_id is None or email is None:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token",
                    headers={"WWW-Authenticate": "Bearer"},
                )
            
            return TokenData(user_id=user_id, email=email, role=role)
        except jwt.PyJWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token",
                headers={"WWW-Authenticate": "Bearer"},
            )

    async def send_email_otp(self, email: str, otp: str) -> bool:
        """Send OTP via email"""
        try:
            # Email configuration
            smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
            smtp_port = int(os.getenv("SMTP_PORT", "587"))
            smtp_username = os.getenv("SMTP_USERNAME", "your-email@gmail.com")
            smtp_password = os.getenv("SMTP_PASSWORD", "your-app-password")

            # Create message
            msg = MIMEMultipart()
            msg['From'] = smtp_username
            msg['To'] = email
            msg['Subject'] = "Cortex AI Technologies - OTP Verification"

            # Email body
            body = f"""
            <html>
            <body>
                <h2>Cortex AI Technologies</h2>
                <p>Your OTP for verification is: <strong>{otp}</strong></p>
                <p>This OTP is valid for 10 minutes.</p>
                <p>If you didn't request this OTP, please ignore this email.</p>
                <br>
                <p>Best regards,<br>Cortex AI Technologies Team</p>
            </body>
            </html>
            """
            
            msg.attach(MIMEText(body, 'html'))

            # Send email
            server = smtplib.SMTP(smtp_server, smtp_port)
            server.starttls()
            server.login(smtp_username, smtp_password)
            text = msg.as_string()
            server.sendmail(smtp_username, email, text)
            server.quit()
            
            return True
        except Exception as e:
            print(f"Email sending error: {e}")
            if self.should_expose_otps():
                print(f"DEV EMAIL OTP for {email}: {otp}")
            return False

    async def send_sms_otp(self, mobile: str, otp: str) -> bool:
        """Send OTP via SMS (placeholder - integrate with SMS service)"""
        try:
            # This is a placeholder - integrate with your SMS service provider
            # Examples: Twilio, AWS SNS, etc.
            print(f"SMS OTP sent to {mobile}: {otp}")
            return True
        except Exception as e:
            print(f"SMS sending error: {e}")
            return False

    async def create_user(self, user_data: UserCreate) -> Dict[str, Any]:
        """Create a new user"""
        # Check if user already exists
        existing_user = await self.auth_users.find_one({
            "$or": [
                {"email": user_data.email},
                {"mobile": user_data.mobile}
            ]
        })
        
        if existing_user:
            if existing_user["email"] == user_data.email:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already registered"
                )
            else:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Mobile number already registered"
                )

        # Hash password
        password_hash = self.hash_password(user_data.password)
        
        # Create user document
        user_doc = {
            "email": user_data.email,
            "mobile": user_data.mobile,
            "password_hash": password_hash,
            "first_name": user_data.first_name,
            "last_name": user_data.last_name,
            "company_name": user_data.company_name,
            "job_title": user_data.job_title,
            "role": "customer",
            "status": "pending_verification",
            "email_verified": False,
            "mobile_verified": False,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "login_attempts": 0,
            "locked_until": None
        }
        
        # Insert user
        result = await self.auth_users.insert_one(user_doc)
        user_doc["_id"] = str(result.inserted_id)
        
        # Send email OTP
        email_otp = self.generate_otp()
        await self.store_otp(user_data.email, None, email_otp, "email")
        email_sent = await self.send_email_otp(user_data.email, email_otp)

        # Send mobile OTP
        mobile_otp = self.generate_otp()
        await self.store_otp(None, user_data.mobile, mobile_otp, "mobile")
        sms_sent = await self.send_sms_otp(user_data.mobile, mobile_otp)

        response: Dict[str, Any] = {
            "message": "User created successfully. Please verify your email and mobile number.",
            "user_id": str(result.inserted_id),
            "email_otp_sent": bool(email_sent),
            "mobile_otp_sent": bool(sms_sent),
        }
        # In development or when sending failed, include OTPs to unblock testing
        if self.should_expose_otps() or (not email_sent) or (not sms_sent):
            response.update({
                "dev_email_otp": email_otp,
                "dev_mobile_otp": mobile_otp,
            })
            print(f"DEV RETURNING OTPS email={email_otp} mobile={mobile_otp}")

        return response

    async def authenticate_user(self, login_data: UserLogin) -> Token:
        """Authenticate user and return JWT token"""
        # Find user by email
        user = await self.auth_users.find_one({"email": login_data.email})
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        # Check if account is locked
        if user.get("locked_until") and datetime.utcnow() < user["locked_until"]:
            raise HTTPException(
                status_code=status.HTTP_423_LOCKED,
                detail="Account is temporarily locked due to multiple failed login attempts"
            )
        
        # Verify password
        if not self.verify_password(login_data.password, user["password_hash"]):
            # Increment login attempts
            await self.auth_users.update_one(
                {"_id": user["_id"]},
                {
                    "$inc": {"login_attempts": 1},
                    "$set": {"locked_until": datetime.utcnow() + timedelta(minutes=15) if user.get("login_attempts", 0) >= 4 else None}
                }
            )
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        # Reset login attempts on successful login
        await self.auth_users.update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "last_login": datetime.utcnow(),
                    "login_attempts": 0,
                    "locked_until": None
                }
            }
        )
        
        # Create access token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = self.create_access_token(
            data={
                "sub": str(user["_id"]),
                "email": user["email"],
                "role": user["role"]
            },
            expires_delta=access_token_expires
        )
        
        return Token(
            access_token=access_token,
            token_type="bearer",
            expires_in=ACCESS_TOKEN_EXPIRE_MINUTES * 60,
            user={
                "id": str(user["_id"]),
                "email": user["email"],
                "first_name": user["first_name"],
                "last_name": user["last_name"],
                "role": user["role"],
                "status": user["status"],
                "email_verified": user["email_verified"],
                "mobile_verified": user["mobile_verified"]
            }
        )

    async def store_otp(self, email: Optional[str], mobile: Optional[str], otp: str, verification_type: str):
        """Store OTP in database"""
        otp_doc = {
            "email": email,
            "mobile": mobile,
            "otp_code": otp,
            "verification_type": verification_type,
            "expires_at": datetime.utcnow() + timedelta(minutes=10),
            "is_used": False,
            "attempts": 0,
            "created_at": datetime.utcnow()
        }
        
        await self.otp_verification.insert_one(otp_doc)

    async def verify_otp(self, verify_data: OTPVerify) -> Dict[str, Any]:
        """Verify OTP and update user verification status"""
        # Find OTP record
        query = {}
        if verify_data.email:
            query["email"] = verify_data.email
        if verify_data.mobile:
            query["mobile"] = verify_data.mobile
        query["verification_type"] = verify_data.verification_type
        query["is_used"] = False
        
        otp_record = await self.otp_verification.find_one(query, sort=[("created_at", -1)])
        
        if not otp_record:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid OTP or OTP not found"
            )
        
        # Check if OTP is expired
        if datetime.utcnow() > otp_record["expires_at"]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="OTP has expired"
            )
        
        # Check if OTP matches
        if otp_record["otp_code"] != verify_data.otp_code:
            # Increment attempts
            await self.otp_verification.update_one(
                {"_id": otp_record["_id"]},
                {"$inc": {"attempts": 1}}
            )
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid OTP code"
            )
        
        # Mark OTP as used
        await self.otp_verification.update_one(
            {"_id": otp_record["_id"]},
            {"$set": {"is_used": True}}
        )
        
        # Update user verification status
        update_field = f"{verify_data.verification_type}_verified"
        await self.auth_users.update_one(
            query,
            {"$set": {update_field: True}}
        )
        
        # Check if both email and mobile are verified, then activate account
        user = await self.auth_users.find_one(query)
        if user and user.get("email_verified") and user.get("mobile_verified"):
            await self.auth_users.update_one(
                {"_id": user["_id"]},
                {"$set": {"status": "active"}}
            )
        
        return {
            "message": f"{verify_data.verification_type.title()} verified successfully",
            "verified": True
        }

    async def resend_otp(self, request_data: OTPRequest) -> Dict[str, Any]:
        """Resend OTP for verification"""
        # Generate new OTP
        otp = self.generate_otp()
        
        # Store OTP
        await self.store_otp(request_data.email, request_data.mobile, otp, request_data.verification_type)

        # Send OTP
        sent = False
        if request_data.verification_type == "email" and request_data.email:
            sent = await self.send_email_otp(request_data.email, otp)
        elif request_data.verification_type == "mobile" and request_data.mobile:
            sent = await self.send_sms_otp(request_data.mobile, otp)

        resp: Dict[str, Any] = {
            "message": f"OTP resent to {request_data.verification_type}",
            "sent": bool(sent)
        }
        if self.should_expose_otps() or not sent:
            key = "dev_email_otp" if request_data.verification_type == "email" else "dev_mobile_otp"
            resp[key] = otp
            print(f"DEV RESEND OTP {key}={otp}")
        return resp

    async def get_user_profile(self, user_id: str) -> UserProfile:
        """Get user profile by ID"""
        try:
            object_id = ObjectId(user_id)
        except Exception:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid user id")
        user = await self.auth_users.find_one({"_id": object_id})
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        return UserProfile(
            id=str(user["_id"]),
            email=user["email"],
            mobile=user["mobile"],
            first_name=user["first_name"],
            last_name=user["last_name"],
            role=user["role"],
            status=user["status"],
            email_verified=user["email_verified"],
            mobile_verified=user["mobile_verified"],
            profile_picture=user.get("profile_picture"),
            company_name=user.get("company_name"),
            job_title=user.get("job_title"),
            created_at=user["created_at"],
            last_login=user.get("last_login")
        )

    async def get_user_subscriptions(self, user_id: str) -> Dict[str, Any]:
        """Return active products and services for a given user.
        Structure example:
        {
          "products": [{"key":"crm","name":"CRM Suite","status":"active","started_at":...,"expires_at":...,"tier":"pro"}],
          "services": [{"key":"web-dev","name":"Web Development","status":"active","started_at":...,"expires_at":...}]
        }
        """
        try:
            object_id = ObjectId(user_id)
        except Exception:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid user id")
        user = await self.auth_users.find_one({"_id": object_id})
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        products = user.get("active_products") or []
        services = user.get("active_services") or []
        return {"products": products, "services": services}

    async def set_user_subscriptions(self, user_id: str, products: list, services: list) -> Dict[str, Any]:
        """Set active products/services for a user."""
        try:
            object_id = ObjectId(user_id)
        except Exception:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid user id")

        result = await self.auth_users.update_one(
            {"_id": object_id},
            {"$set": {"active_products": products or [], "active_services": services or []}}
        )
        if result.matched_count == 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
        return {"message": "Subscriptions updated", "products": products or [], "services": services or []}

    async def update_user_profile(self, user_id: str, update_data: dict) -> Dict[str, Any]:
        """Update user profile"""
        update_data["updated_at"] = datetime.utcnow()
        
        result = await self.auth_users.update_one(
            {"_id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found or no changes made"
            )
        
        return {"message": "Profile updated successfully"}

    async def get_dashboard_stats(self) -> Dict[str, Any]:
        """Get dashboard statistics"""
        total_users = await self.auth_users.count_documents({})
        active_users = await self.auth_users.count_documents({"status": "active"})
        pending_verifications = await self.auth_users.count_documents({"status": "pending_verification"})
        
        return {
            "total_users": total_users,
            "active_users": active_users,
            "pending_verifications": pending_verifications,
            "total_revenue": 0.0,  # Placeholder
            "monthly_revenue": 0.0,  # Placeholder
            "growth_rate": 0.0  # Placeholder
        }
