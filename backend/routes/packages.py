from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from models import PackageResponse
from database import get_database

router = APIRouter(prefix="/packages", tags=["packages"])

@router.get("/", response_model=List[PackageResponse])
async def get_packages(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all active packages."""
    packages = await db.packages.find({"is_active": True}).to_list(1000)
    return [
        PackageResponse(
            id=pkg["id"],
            name=pkg["name"],
            description=pkg["description"],
            price=pkg["price"],
            currency=pkg["currency"],
            period=pkg["period"],
            channels_count=pkg["channels_count"],
            features=pkg["features"],
            is_popular=pkg.get("is_popular", False),
            stripe_price_id=pkg.get("stripe_price_id")
        )
        for pkg in packages
    ]

@router.get("/{package_id}", response_model=PackageResponse)
async def get_package(package_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get a specific package by ID."""
    package = await db.packages.find_one({"id": package_id, "is_active": True})
    if not package:
        raise HTTPException(status_code=404, detail="Package not found")
    
    return PackageResponse(
        id=package["id"],
        name=package["name"],
        description=package["description"],
        price=package["price"],
        currency=package["currency"],
        period=package["period"],
        channels_count=package["channels_count"],
        features=package["features"],
        is_popular=package.get("is_popular", False),
        stripe_price_id=package.get("stripe_price_id")
    )