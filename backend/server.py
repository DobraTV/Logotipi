from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime

# Import routes
from routes.auth import router as auth_router
from routes.packages import router as packages_router
from routes.products import router as products_router
from routes.channels import router as channels_router
from routes.testimonials import router as testimonials_router
from routes.payments import router as payments_router
from routes.subscriptions import router as subscriptions_router
from routes.orders import router as orders_router
from routes.payment_methods import router as payment_methods_router
from database import init_database, close_database

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="mPWR Media TV API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Basic health check
@api_router.get("/")
async def root():
    return {"message": "mPWR Media TV API is running"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Include all routers
api_router.include_router(auth_router)
api_router.include_router(packages_router)
api_router.include_router(products_router)
api_router.include_router(channels_router)
api_router.include_router(testimonials_router)
api_router.include_router(payments_router)
api_router.include_router(subscriptions_router)
api_router.include_router(orders_router)
api_router.include_router(payment_methods_router)

# Include the router in the main app
app.include_router(api_router)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database on startup."""
    await init_database()
    logger.info("mPWR Media TV API started successfully")

@app.on_event("shutdown")
async def shutdown_event():
    """Close database connection on shutdown."""
    await close_database()
    logger.info("mPWR Media TV API shut down")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)