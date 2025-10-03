from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from models import OrderCreate, OrderResponse, UserResponse, Order, OrderStatus
from database import get_database
from auth import get_current_active_user

router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/user", response_model=List[OrderResponse])
async def get_user_orders(
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Get current user's orders."""
    orders = await db.orders.find({"user_id": current_user.id}).to_list(1000)
    
    result = []
    for order in orders:
        # Get product name
        product = await db.products.find_one({"id": order["product_id"]})
        product_name = product["name"] if product else "Unknown Product"
        
        result.append(OrderResponse(
            id=order["id"],
            user_id=order["user_id"],
            product_name=product_name,
            quantity=order["quantity"],
            total_amount=order["total_amount"],
            status=order["status"],
            shipping_address=order["shipping_address"],
            created_at=order["created_at"]
        ))
    
    return result

@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Get a specific order."""
    order = await db.orders.find_one({
        "id": order_id,
        "user_id": current_user.id
    })
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Get product name
    product = await db.products.find_one({"id": order["product_id"]})
    product_name = product["name"] if product else "Unknown Product"
    
    return OrderResponse(
        id=order["id"],
        user_id=order["user_id"],
        product_name=product_name,
        quantity=order["quantity"],
        total_amount=order["total_amount"],
        status=order["status"],
        shipping_address=order["shipping_address"],
        created_at=order["created_at"]
    )

@router.post("/cancel/{order_id}")
async def cancel_order(
    order_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: UserResponse = Depends(get_current_active_user)
):
    """Cancel an order."""
    order = await db.orders.find_one({
        "id": order_id,
        "user_id": current_user.id
    })
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    if order["status"] in [OrderStatus.SHIPPED, OrderStatus.DELIVERED, OrderStatus.CANCELED]:
        raise HTTPException(status_code=400, detail="Order cannot be canceled")
    
    # Update order status
    await db.orders.update_one(
        {"id": order_id},
        {"$set": {"status": OrderStatus.CANCELED}}
    )
    
    return {"message": "Order canceled successfully"}