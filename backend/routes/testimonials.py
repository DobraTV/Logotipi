from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from models import TestimonialResponse
from database import get_database

router = APIRouter(prefix="/testimonials", tags=["testimonials"])

@router.get("/", response_model=List[TestimonialResponse])
async def get_testimonials(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all active testimonials."""
    testimonials = await db.testimonials.find({"is_active": True}).to_list(1000)
    return [
        TestimonialResponse(
            id=testimonial["id"],
            name=testimonial["name"],
            role=testimonial["role"],
            comment=testimonial["comment"],
            rating=testimonial["rating"],
            avatar_url=testimonial["avatar_url"]
        )
        for testimonial in testimonials
    ]