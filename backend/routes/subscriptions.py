from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from models import SubscriptionCreate, SubscriptionResponse, UserResponse, SubscriptionStatus
from database import get_database
from auth import get_current_active_user

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

@router.get("/user", response_model=List[SubscriptionResponse])
async def get_user_subscriptions(
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Get current user's subscriptions."""
    subscriptions = await db.subscriptions.find({"user_id": current_user.id}).to_list(1000)
    
    result = []
    for subscription in subscriptions:
        # Get package name
        package = await db.packages.find_one({"id": subscription["package_id"]})
        package_name = package["name"] if package else "Unknown Package"
        
        result.append(SubscriptionResponse(
            id=subscription["id"],
            user_id=subscription["user_id"],
            package_id=subscription["package_id"],
            package_name=package_name,
            status=subscription["status"],
            current_period_start=subscription.get("current_period_start"),
            current_period_end=subscription.get("current_period_end"),
            created_at=subscription["created_at"]
        ))
    
    return result

@router.post("/cancel")
async def cancel_subscription(
    subscription_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Cancel a subscription."""
    subscription = await db.subscriptions.find_one({
        "id": subscription_id,
        "user_id": current_user.id
    })
    
    if not subscription:
        raise HTTPException(status_code=404, detail="Subscription not found")
    
    if subscription["status"] == SubscriptionStatus.CANCELED:
        raise HTTPException(status_code=400, detail="Subscription already canceled")
    
    # Update subscription status
    await db.subscriptions.update_one(
        {"id": subscription_id},
        {"$set": {"status": SubscriptionStatus.CANCELED}}
    )
    
    # Check if user has any other active subscriptions
    active_subscriptions = await db.subscriptions.count_documents({
        "user_id": current_user.id,
        "status": SubscriptionStatus.ACTIVE
    })
    
    # If no active subscriptions, update user status
    if active_subscriptions == 0:
        await db.users.update_one(
            {"id": current_user.id},
            {"$set": {"subscription_status": None}}
        )
    
    return {"message": "Subscription canceled successfully"}

@router.get("/active", response_model=List[SubscriptionResponse])
async def get_active_subscriptions(
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Get current user's active subscriptions."""
    subscriptions = await db.subscriptions.find({
        "user_id": current_user.id,
        "status": SubscriptionStatus.ACTIVE
    }).to_list(1000)
    
    result = []
    for subscription in subscriptions:
        # Get package name
        package = await db.packages.find_one({"id": subscription["package_id"]})
        package_name = package["name"] if package else "Unknown Package"
        
        result.append(SubscriptionResponse(
            id=subscription["id"],
            user_id=subscription["user_id"],
            package_id=subscription["package_id"],
            package_name=package_name,
            status=subscription["status"],
            current_period_start=subscription.get("current_period_start"),
            current_period_end=subscription.get("current_period_end"),
            created_at=subscription["created_at"]
        ))
    
    return result