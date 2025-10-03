from fastapi import APIRouter, Depends, HTTPException, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Optional
from models import ChannelResponse
from database import get_database

router = APIRouter(prefix="/channels", tags=["channels"])

@router.get("/", response_model=List[ChannelResponse])
async def get_channels(
    package_id: Optional[str] = Query(None, description="Filter by package ID"),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get channels, optionally filtered by package."""
    query = {"is_active": True}
    if package_id:
        query["package_ids"] = package_id
    
    channels = await db.channels.find(query).to_list(1000)
    return [
        ChannelResponse(
            id=channel["id"],
            name=channel["name"],
            category=channel["category"],
            logo_url=channel["logo_url"],
            package_ids=channel["package_ids"]
        )
        for channel in channels
    ]

@router.get("/{channel_id}", response_model=ChannelResponse)
async def get_channel(channel_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get a specific channel by ID."""
    channel = await db.channels.find_one({"id": channel_id, "is_active": True})
    if not channel:
        raise HTTPException(status_code=404, detail="Channel not found")
    
    return ChannelResponse(
        id=channel["id"],
        name=channel["name"],
        category=channel["category"],
        logo_url=channel["logo_url"],
        package_ids=channel["package_ids"]
    )