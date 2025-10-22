import os
from pathlib import Path
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from typing import List, Dict, Any
from models import ContactSubmission, JobApplication, User

# Email configuration
conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME", ""),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", ""),
    MAIL_FROM=os.getenv("MAIL_FROM", "noreply@ariskai.com"),
    MAIL_PORT=int(os.getenv("MAIL_PORT", "587")),
    MAIL_SERVER=os.getenv("MAIL_SERVER", "smtp.gmail.com"),
    MAIL_FROM_NAME=os.getenv("MAIL_FROM_NAME", "Cortex AI Technologies"),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True,
    TEMPLATE_FOLDER=Path(__file__).parent / 'templates'
)

fastmail = FastMail(conf)

async def send_contact_notification(contact: ContactSubmission):
    """Send email notification for new contact submission"""
    try:
        html_content = f"""
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> {contact.first_name} {contact.last_name}</p>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Company:</strong> {contact.company or 'Not specified'}</p>
        <p><strong>Phone:</strong> {contact.phone or 'Not specified'}</p>
        <p><strong>Service:</strong> {contact.service or 'Not specified'}</p>
        <p><strong>Message:</strong></p>
        <p>{contact.message}</p>
        <p><strong>Submitted:</strong> {contact.created_at}</p>
        """

        message = MessageSchema(
            subject="New Contact Form Submission - Cortex AI Technologies",
            recipients=["admin@ariskai.com"],
            body=html_content,
            subtype=MessageType.html
        )
        
        await fastmail.send_message(message)
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False

async def send_user_registration_notification(user: User):
    """Send email notification for new user registration"""
    try:
        html_content = f"""
        <h2>New User Registration</h2>
        <p><strong>Name:</strong> {user.first_name} {user.last_name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Company:</strong> {user.company or 'Not specified'}</p>
        <p><strong>Phone:</strong> {user.phone or 'Not specified'}</p>
        <p><strong>Status:</strong> {user.status}</p>
        <p><strong>Registered:</strong> {user.created_at}</p>
        <p>Please review and approve/reject this registration in the admin panel.</p>
        """

        message = MessageSchema(
            subject="New User Registration - Cortex AI Technologies",
            recipients=["admin@ariskai.com"],
            body=html_content,
            subtype=MessageType.html
        )
        
        await fastmail.send_message(message)
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False

async def send_job_application_notification(application: JobApplication, job_title: str):
    """Send email notification for new job application"""
    try:
        html_content = f"""
        <h2>New Job Application</h2>
        <p><strong>Position:</strong> {job_title}</p>
        <p><strong>Candidate:</strong> {application.first_name} {application.last_name}</p>
        <p><strong>Email:</strong> {application.email}</p>
        <p><strong>Phone:</strong> {application.phone}</p>
        <p><strong>Experience:</strong> {application.experience_years} years</p>
        <p><strong>Current Company:</strong> {application.current_company or 'Not specified'}</p>
        <p><strong>Current Position:</strong> {application.current_position or 'Not specified'}</p>
        <p><strong>Expected Salary:</strong> {application.expected_salary or 'Not specified'}</p>
        <p><strong>Cover Letter:</strong></p>
        <p>{application.cover_letter}</p>
        <p><strong>Applied:</strong> {application.created_at}</p>
        """

        message = MessageSchema(
            subject=f"New Job Application - {job_title}",
            recipients=["admin@ariskai.com"],
            body=html_content,
            subtype=MessageType.html
        )
        
        await fastmail.send_message(message)
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False

async def send_user_approval_email(user: User):
    """Send approval email to user"""
    try:
        html_content = f"""
        <h2>Welcome to Cortex AI Technologies!</h2>
        <p>Dear {user.first_name},</p>
        <p>Your trial account has been approved! You can now access your dashboard and explore our AI-powered solutions.</p>
        <p><strong>Trial Details:</strong></p>
        <ul>
            <li>Start Date: {user.trial_start_date}</li>
            <li>End Date: {user.trial_end_date}</li>
        </ul>
        <p><a href="{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/login">Login to your account</a></p>
        <p>If you have any questions, please don't hesitate to contact our support team.</p>
        <p>Best regards,<br>Cortex AI Technologies Team</p>
        """

        message = MessageSchema(
            subject="Your Cortex AI Technologies Trial Account is Approved!",
            recipients=[user.email],
            body=html_content,
            subtype=MessageType.html
        )
        
        await fastmail.send_message(message)
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False

async def send_user_rejection_email(user: User, reason: str = ""):
    """Send rejection email to user"""
    try:
        html_content = f"""
        <h2>Cortex AI Technologies Trial Application Update</h2>
        <p>Dear {user.first_name},</p>
        <p>Thank you for your interest in Cortex AI Technologies. Unfortunately, we are unable to approve your trial application at this time.</p>
        {f"<p><strong>Reason:</strong> {reason}</p>" if reason else ""}
        <p>If you have any questions or would like to discuss alternative options, please contact our support team.</p>
        <p>Best regards,<br>Cortex AI Technologies Team</p>
        """

        message = MessageSchema(
            subject="Cortex AI Technologies Trial Application Update",
            recipients=[user.email],
            body=html_content,
            subtype=MessageType.html
        )
        
        await fastmail.send_message(message)
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False