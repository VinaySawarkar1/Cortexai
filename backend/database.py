import os
from pathlib import Path
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import bcrypt
from dotenv import load_dotenv

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection - use environment variables for Azure deployment
mongo_url = os.getenv('MONGODB_URL', 'mongodb+srv://vinay:vinay12345@cluster0.ldhk4dc.mongodb.net/')
db_name = os.getenv('DATABASE_NAME', 'cortex_ai')
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Collections
admins_collection = db.admins
products_collection = db.products
users_collection = db.users
contacts_collection = db.contacts
testimonials_collection = db.testimonials
jobs_collection = db.jobs
job_applications_collection = db.job_applications
company_settings_collection = db.company_settings
statistics_collection = db.statistics
team_members_collection = db.team_members
contact_messages_collection = db.contact_messages

# Authentication collections
auth_users_collection = db.auth_users
otp_verification_collection = db.otp_verification
password_reset_collection = db.password_reset

async def init_database():
    """Initialize database with default data"""
    try:
        # Test MongoDB connection first
        await client.admin.command('ping')
        
        # Create default admin if not exists
        admin_exists = await admins_collection.find_one({"username": "admin"})
        if not admin_exists:
            from models import Admin
            password_hash = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
            default_admin = Admin(
                username="admin",
                email="admin@ariskai.com",
                password_hash=password_hash,
                is_active=True
            )
            admin_dict = default_admin.dict()
            result = await admins_collection.insert_one(admin_dict)
            # Ensure the id field is properly set
            await admins_collection.update_one(
                {"_id": result.inserted_id},
                {"$set": {"id": admin_dict["id"]}}
            )
            print("Default admin created: username=admin, password=admin123")

        # Create default company settings if not exists
        company_exists = await company_settings_collection.find_one({})
        if not company_exists:
            from models import CompanySettings
            default_company = CompanySettings(
                company_name="Cortex AI Technologies",
                tagline="Grow your business with AI-powered solutions",
                description="Transform your operations with ARISK's comprehensive suite of AI-based business solutions.",
                contact_phone="+91 12345 67890",
                contact_email="hello@ariskai.com",
                address="Mumbai, India",
                logo_url="https://customer-assets.emergentagent.com/job_0068d1e5-1fdb-44b8-9cca-ec403a68aaaa/artifacts/grtgpi6e_image.png"
            )
            await company_settings_collection.insert_one(default_company.dict())
            print("✅ Default company settings created")

        # Create default statistics if not exists
        stats_exists = await statistics_collection.find_one({})
        if not stats_exists:
            from models import Statistic
            default_stats = [
                Statistic(metric="10,000+", label="Happy Customers", icon="users", color="text-cyan-600", sort_order=1),
                Statistic(metric="300%", label="Average ROI", icon="trending-up", color="text-green-600", sort_order=2),
                Statistic(metric="₹500M+", label="Revenue Generated", icon="dollar-sign", color="text-blue-600", sort_order=3),
                Statistic(metric="4.9/5", label="Customer Rating", icon="star", color="text-yellow-600", sort_order=4)
            ]
            for stat in default_stats:
                await statistics_collection.insert_one(stat.dict())
            print("✅ Default statistics created")

        # Create default products if not exists
        products_count = await products_collection.count_documents({})
        if products_count == 0:
            from models import Product
            default_products = [
                Product(
                    id="crm",
                    title="AI-based CRM",
                    description="Intelligent customer relationship management with AI-powered insights and automation.",
                    features=["Lead Scoring", "Predictive Analytics", "Automated Workflows", "Customer Insights"],
                    pricing="Starting at ₹2,999/month",
                    icon="brain",
                    color="from-cyan-500 to-blue-600",
                    bg_color="bg-cyan-50",
                    category="product",
                    is_active=True,
                    sort_order=1,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="erp",
                    title="ERP Solutions",
                    description="Comprehensive enterprise resource planning to streamline your business operations.",
                    features=["Inventory Management", "Financial Planning", "Supply Chain", "Reporting"],
                    pricing="Starting at ₹4,999/month",
                    icon="database",
                    color="from-blue-500 to-indigo-600",
                    bg_color="bg-blue-50",
                    category="product",
                    is_active=True,
                    sort_order=2,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="mail",
                    title="Mail Automation",
                    description="Smart email marketing and automation platform with AI-driven personalization.",
                    features=["Email Campaigns", "Automation Workflows", "A/B Testing", "Analytics"],
                    pricing="Starting at ₹1,999/month",
                    icon="mail",
                    color="from-green-500 to-emerald-600",
                    bg_color="bg-green-50",
                    category="product",
                    is_active=True,
                    sort_order=3,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="hr",
                    title="HR Management",
                    description="Complete human resource management system with payroll and performance tracking.",
                    features=["Employee Management", "Payroll System", "Performance Reviews", "Attendance"],
                    pricing="Starting at ₹3,499/month",
                    icon="users",
                    color="from-purple-500 to-violet-600",
                    bg_color="bg-purple-50",
                    category="product",
                    is_active=True,
                    sort_order=4,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="operations",
                    title="Operation Management",
                    description="Optimize your business operations with intelligent process automation.",
                    features=["Process Automation", "Resource Planning", "Quality Control", "Monitoring"],
                    pricing="Starting at ₹3,999/month",
                    icon="settings",
                    color="from-orange-500 to-red-600",
                    bg_color="bg-orange-50",
                    category="product",
                    is_active=True,
                    sort_order=5,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="web-dev",
                    title="Website Development",
                    description="Professional website development services with modern technologies.",
                    features=["Responsive Design", "SEO Optimization", "E-commerce", "Maintenance"],
                    pricing="Starting at ₹49,999",
                    icon="globe",
                    color="from-teal-500 to-cyan-600",
                    bg_color="bg-teal-50",
                    category="service",
                    is_active=True,
                    sort_order=6,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="system-dev",
                    title="System Development",
                    description="Custom software development tailored to your specific business needs.",
                    features=["Custom Software", "API Integration", "Database Design", "Support"],
                    pricing="Custom Pricing",
                    icon="code",
                    color="from-gray-600 to-gray-800",
                    bg_color="bg-gray-50",
                    category="service",
                    is_active=True,
                    sort_order=7,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                ),
                Product(
                    id="company-mgmt",
                    title="Company Management",
                    description="All-in-one company management software for complete business oversight.",
                    features=["Document Management", "Project Tracking", "Communication", "Analytics"],
                    pricing="Starting at ₹5,999/month",
                    icon="building2",
                    color="from-pink-500 to-rose-600",
                    bg_color="bg-pink-50",
                    category="product",
                    is_active=True,
                    sort_order=8,
                    image_url="",
                    video_url="",
                    thumbnail_url=""
                )
            ]
            for product in default_products:
                await products_collection.insert_one(product.dict())
            print("✅ Default products and services created")

        # Create default team members if not exists
        team_members_count = await team_members_collection.count_documents({})
        if team_members_count == 0:
            from models import TeamMember
            default_team_members = [
                TeamMember(
                    id="team-1",
                    name="Amit Sharma",
                    role="CEO & Founder",
                    description="Former VP of Engineering at Fortune 500 companies. 15+ years in AI and enterprise software.",
                    image_url="",
                    linkedin_url="",
                    email="amit@cortexaitechnologies.com",
                    sort_order=1,
                    is_active=True
                ),
                TeamMember(
                    id="team-2",
                    name="Priya Patel",
                    role="CTO",
                    description="AI researcher and engineer with PhD from IIT. Led product development at leading tech companies.",
                    image_url="",
                    linkedin_url="",
                    email="priya@cortexaitechnologies.com",
                    sort_order=2,
                    is_active=True
                ),
                TeamMember(
                    id="team-3",
                    name="Rajesh Kumar",
                    role="VP of Sales",
                    description="Sales leader with 12+ years experience in B2B software and enterprise solutions.",
                    image_url="",
                    linkedin_url="",
                    email="rajesh@cortexaitechnologies.com",
                    sort_order=3,
                    is_active=True
                ),
                TeamMember(
                    id="team-4",
                    name="Sneha Gupta",
                    role="Head of Design",
                    description="UX design expert focused on creating intuitive and accessible business software interfaces.",
                    image_url="",
                    linkedin_url="",
                    email="sneha@cortexaitechnologies.com",
                    sort_order=4,
                    is_active=True
                )
            ]
            
            for member in default_team_members:
                await team_members_collection.insert_one(member.dict())
            print("✅ Default team members created")

        # Create sample auth users with subscriptions if not exists
        auth_users_count = await auth_users_collection.count_documents({})
        if auth_users_count == 0:
            from auth_service import AuthService
            auth_service = AuthService(db)
            
            # Create sample users with subscriptions
            sample_users = [
                {
                    "email": "john.doe@example.com",
                    "mobile": "+919876543210",
                    "password_hash": auth_service.hash_password("password123"),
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
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow()
                },
                {
                    "email": "jane.smith@example.com",
                    "mobile": "+919876543211",
                    "password_hash": auth_service.hash_password("password123"),
                    "first_name": "Jane",
                    "last_name": "Smith",
                    "company_name": "GrowthTech Inc",
                    "role": "customer",
                    "status": "active",
                    "email_verified": True,
                    "mobile_verified": True,
                    "active_products": [
                        {"key": "erp", "name": "ERP Solutions", "status": "active", "tier": "enterprise"}
                    ],
                    "active_services": [
                        {"key": "system-dev", "name": "System Development", "status": "active", "plan": "quarterly"}
                    ],
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow()
                }
            ]
            
            for user_data in sample_users:
                await auth_users_collection.insert_one(user_data)
            print("✅ Sample auth users with subscriptions created")

        # Create default testimonials if not exists
        testimonials_count = await testimonials_collection.count_documents({})
        if testimonials_count == 0:
            from models import Testimonial
            default_testimonials = [
                Testimonial(
                    name="Rajesh Kumar",
                    position="CEO",
                    company="TechFlow Solutions",
                    rating=5,
                    testimonial="Cortex AI Technologies transformed our business operations completely. The CRM system increased our sales by 150% within 6 months.",
                    results={"metric": "150%", "description": "Increase in Sales"},
                    is_approved=True
                ),
                Testimonial(
                    name="Priya Sharma",
                    position="Operations Director",
                    company="Global Enterprises",
                    rating=5,
                    testimonial="The ERP solution streamlined our entire workflow. We reduced operational costs by 40% while improving efficiency.",
                    results={"metric": "40%", "description": "Cost Reduction"},
                    is_approved=True
                )
            ]
            for testimonial in default_testimonials:
                await testimonials_collection.insert_one(testimonial.dict())
            print("Default testimonials created")

        print("Database initialization completed successfully")

    except Exception as e:
        print(f"Database initialization error: {e}")

async def close_database():
    """Close database connection"""
    client.close()