from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum
import uuid

# Enums
class SubscriptionStatus(str, Enum):
    ACTIVE = "active"
    CANCELED = "canceled"
    PAST_DUE = "past_due"
    UNPAID = "unpaid"
    TRIALING = "trialing"

class PaymentStatus(str, Enum):
    PENDING = "pending"
    PAID = "paid"
    FAILED = "failed"
    CANCELED = "canceled"
    EXPIRED = "expired"

class OrderStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELED = "canceled"

# User Models
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    first_name: str
    last_name: str
    phone: Optional[str] = None
    is_active: bool = True
    subscription_status: Optional[SubscriptionStatus] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class UserResponse(BaseModel):
    id: str
    email: str
    first_name: str
    last_name: str
    phone: Optional[str] = None
    is_active: bool
    subscription_status: Optional[SubscriptionStatus] = None
    created_at: datetime

# Package Models
class Package(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    currency: str = "EUR"
    period: str = "month"  # month, year
    channels_count: int
    features: List[str]
    is_active: bool = True
    is_popular: bool = False
    stripe_price_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class PackageResponse(BaseModel):
    id: str
    name: str
    description: str
    price: float
    currency: str
    period: str
    channels_count: int
    features: List[str]
    is_popular: bool
    stripe_price_id: Optional[str] = None

# Channel Models
class Channel(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    logo_url: str
    stream_url: Optional[str] = None
    package_ids: List[str] = []
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ChannelResponse(BaseModel):
    id: str
    name: str
    category: str
    logo_url: str
    package_ids: List[str]

# Subscription Models
class SubscriptionCreate(BaseModel):
    package_id: str

class Subscription(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    package_id: str
    stripe_subscription_id: Optional[str] = None
    status: SubscriptionStatus
    current_period_start: Optional[datetime] = None
    current_period_end: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class SubscriptionResponse(BaseModel):
    id: str
    user_id: str
    package_id: str
    package_name: str
    status: SubscriptionStatus
    current_period_start: Optional[datetime] = None
    current_period_end: Optional[datetime] = None
    created_at: datetime

# Product Models
class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    currency: str = "EUR"
    image_url: str
    features: List[str]
    is_active: bool = True
    stripe_price_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProductResponse(BaseModel):
    id: str
    name: str
    description: str
    price: float
    currency: str
    image_url: str
    features: List[str]
    stripe_price_id: Optional[str] = None

# Payment Models
class PaymentTransaction(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    user_email: Optional[str] = None
    session_id: str
    payment_intent_id: Optional[str] = None
    amount: float
    currency: str
    status: PaymentStatus
    payment_status: str
    metadata: Dict[str, Any] = {}
    package_id: Optional[str] = None
    product_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class CheckoutRequest(BaseModel):
    package_id: Optional[str] = None
    product_id: Optional[str] = None
    quantity: int = 1
    success_url: str
    cancel_url: str

# Order Models
class OrderCreate(BaseModel):
    product_id: str
    quantity: int = 1
    shipping_address: Dict[str, str]

class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    product_id: str
    quantity: int
    total_amount: float
    status: OrderStatus
    shipping_address: Dict[str, str]
    payment_transaction_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class OrderResponse(BaseModel):
    id: str
    user_id: str
    product_name: str
    quantity: int
    total_amount: float
    status: OrderStatus
    shipping_address: Dict[str, str]
    created_at: datetime

# Auth Models
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class AuthResponse(BaseModel):
    user: UserResponse
    token: str
    message: str

# EPG Models
class EPGProgram(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    channel_id: str
    title: str
    description: str
    start_time: datetime
    end_time: datetime
    category: Optional[str] = None

class EPGResponse(BaseModel):
    channel_id: str
    date: str
    programs: List[EPGProgram]

# Testimonial Models
class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str
    comment: str
    rating: int = Field(ge=1, le=5)
    avatar_url: str
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

class TestimonialResponse(BaseModel):
    id: str
    name: str
    role: str
    comment: str
    rating: int
    avatar_url: str