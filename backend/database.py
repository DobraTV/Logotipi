from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
import os
from typing import List
from models import Package, Channel, Product, Testimonial, User
from datetime import datetime
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def init_database():
    """Initialize database with sample data."""
    
    # Create indexes
    await db.users.create_index("email", unique=True)
    await db.payment_transactions.create_index("session_id", unique=True)
    await db.subscriptions.create_index(["user_id", "package_id"])
    
    # Check if packages already exist
    existing_packages = await db.packages.count_documents({})
    if existing_packages > 0:
        return  # Data already initialized
    
    # Sample packages
    packages = [
        Package(
            id="basic-package",
            name="Basic Package",
            description="Essential entertainment for the whole family",
            price=4.99,
            currency="EUR",
            period="month",
            channels_count=8,
            features=[
                "HD Quality streaming",
                "Mobile app access",
                "Basic channel lineup",
                "SMS interaction",
                "24/7 customer support",
                "🎉 Best Value Starter Plan!"
            ],
            is_popular=False
        ),
        Package(
            id="premium-package",
            name="Premium Package",
            description="Complete entertainment experience with premium content",
            price=9.99,
            currency="EUR",
            period="month",
            channels_count=12,
            features=[
                "All Basic Package features",
                "Premium HD channels",
                "Sports & Movie channels",
                "Multi-device streaming",
                "Cloud DVR storage",
                "International channels",
                "🎉 Most Popular Choice!"
            ],
            is_popular=True
        ),
        Package(
            id="ultimate-package",
            name="Ultimate Package",
            description="Everything you need for ultimate entertainment",
            price=19.99,
            currency="EUR",
            period="month",
            channels_count=62,
            features=[
                "All Premium Package features",
                "Adult content channels",
                "Pay-per-view events",
                "Unlimited cloud storage",
                "4K Ultra HD quality",
                "Priority customer support",
                "🎉 Premium Experience!"
            ],
            is_popular=False
        )
    ]
    
    # Insert packages
    for package in packages:
        await db.packages.insert_one(package.dict())
    
    # Sample channels
    channels = [
        Channel(
            name="mPWR News HD",
            category="News",
            logo_url="https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=100&h=100&fit=crop",
            package_ids=["basic-package", "premium-package", "ultimate-package"]
        ),
        Channel(
            name="mPWR Sports",
            category="Sports",
            logo_url="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop",
            package_ids=["basic-package", "premium-package", "ultimate-package"]
        ),
        Channel(
            name="mPWR Movies",
            category="Movies",
            logo_url="https://images.unsplash.com/photo-1489599316261-2b8d8b6e1c5e?w=100&h=100&fit=crop",
            package_ids=["basic-package", "premium-package", "ultimate-package"]
        ),
        Channel(
            name="mPWR Premium Sports",
            category="Sports",
            logo_url="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=100&h=100&fit=crop",
            package_ids=["premium-package", "ultimate-package"]
        ),
        Channel(
            name="mPWR International",
            category="International",
            logo_url="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop",
            package_ids=["premium-package", "ultimate-package"]
        )
    ]
    
    # Insert channels
    for channel in channels:
        await db.channels.insert_one(channel.dict())
    
    # Sample products
    products = [
        Product(
            name="Android TV Box",
            description="Stream mPWR Media TV on your television",
            price=29.99,
            currency="EUR",
            image_url="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
            features=[
                "4K Ultra HD support",
                "Android TV OS",
                "Voice remote control",
                "Built-in WiFi",
                "Multiple streaming apps"
            ]
        ),
        Product(
            name="MAG TV Box",
            description="Professional IPTV set-top box for premium experience",
            price=79.99,
            currency="EUR",
            image_url="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=300&fit=crop",
            features=[
                "Linux-based system",
                "Full HD 1080p & 4K support",
                "HDMI output",
                "Ethernet connection",
                "Remote control included"
            ]
        ),
        Product(
            name="Android Phone Device",
            description="Mobile streaming device with mPWR Media TV app pre-installed",
            price=99.99,
            currency="EUR",
            image_url="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
            features=[
                "Pre-installed mPWR Media TV app",
                "Android 12 operating system",
                "HD display screen",
                "WiFi and mobile data support",
                "Portable streaming anywhere"
            ]
        )
    ]
    
    # Insert products
    for product in products:
        await db.products.insert_one(product.dict())
    
    # Sample testimonials
    testimonials = [
        Testimonial(
            name="Sarah Johnson",
            role="Family Customer",
            comment="mPWR Media TV has transformed our family entertainment. Great quality and affordable pricing!",
            rating=5,
            avatar_url="https://images.unsplash.com/photo-1494790108755-2616b612b601?w=100&h=100&fit=crop&crop=face"
        ),
        Testimonial(
            name="Michael Chen",
            role="Sports Fan",
            comment="The sports coverage is amazing. Never miss a game with the mobile streaming feature.",
            rating=5,
            avatar_url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
        ),
        Testimonial(
            name="Emma Rodriguez",
            role="Movie Enthusiast",
            comment="Incredible movie selection and the HD quality is outstanding. Highly recommended!",
            rating=5,
            avatar_url="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
        )
    ]
    
    # Insert testimonials
    for testimonial in testimonials:
        await db.testimonials.insert_one(testimonial.dict())
    
    print("Database initialized with sample data")

async def get_database() -> AsyncIOMotorDatabase:
    """Dependency to get database instance."""
    return db

async def close_database():
    """Close database connection."""
    client.close()