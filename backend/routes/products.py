from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from models import ProductResponse
from database import get_database

router = APIRouter(prefix="/products", tags=["products"])

@router.get("/", response_model=List[ProductResponse])
async def get_products(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all active products."""
    products = await db.products.find({"is_active": True}).to_list(1000)
    return [
        ProductResponse(
            id=product["id"],
            name=product["name"],
            description=product["description"],
            price=product["price"],
            currency=product["currency"],
            image_url=product["image_url"],
            features=product["features"],
            stripe_price_id=product.get("stripe_price_id")
        )
        for product in products
    ]

@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(product_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get a specific product by ID."""
    product = await db.products.find_one({"id": product_id, "is_active": True})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return ProductResponse(
        id=product["id"],
        name=product["name"],
        description=product["description"],
        price=product["price"],
        currency=product["currency"],
        image_url=product["image_url"],
        features=product["features"],
        stripe_price_id=product.get("stripe_price_id")
    )