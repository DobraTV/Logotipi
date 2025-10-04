from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import Optional, Dict, Any
from datetime import datetime
import os
from models import PaymentTransaction, PaymentStatus, UserResponse
from database import get_database
from auth import get_current_active_user
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionRequest

router = APIRouter(prefix="/payment-methods", tags=["payment-methods"])

# Payment method configurations
PAYMENT_METHODS = {
    "stripe": {
        "name": "Stripe",
        "description": "Pay securely with Stripe",
        "supported_currencies": ["EUR", "USD", "GBP"],
        "processing_time": "instant",
        "fees": "2.9% + 0.30"
    },
    "paypal": {
        "name": "PayPal",
        "description": "Pay with your PayPal account",
        "supported_currencies": ["EUR", "USD", "GBP"],
        "processing_time": "instant",
        "fees": "3.4% + 0.35"
    },
    "card": {
        "name": "Credit/Debit Card",
        "description": "Pay directly with your card",
        "supported_currencies": ["EUR", "USD", "GBP"],
        "processing_time": "instant",
        "fees": "2.9% + 0.30"
    },
    "santander": {
        "name": "Santander Webshop",
        "description": "Pay with Santander secure payment",
        "supported_currencies": ["EUR"],
        "processing_time": "1-2 business days",
        "fees": "1.5% + 0.25",
        "enabled": False  # Will be enabled when implemented
    }
}

@router.get("/available")
async def get_available_payment_methods(
    currency: str = "EUR",
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get available payment methods for the given currency."""
    available_methods = {}
    
    for method_id, method_config in PAYMENT_METHODS.items():
        if currency in method_config.get("supported_currencies", []):
            # Only include enabled methods (Santander is disabled by default)
            if method_config.get("enabled", True):
                available_methods[method_id] = {
                    "id": method_id,
                    "name": method_config["name"],
                    "description": method_config["description"],
                    "processing_time": method_config["processing_time"],
                    "fees": method_config["fees"]
                }
    
    return {"available_methods": available_methods}

@router.post("/stripe/checkout")
async def create_stripe_checkout(
    payment_data: Dict[str, Any],
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: Optional[UserResponse] = None
):
    """Create Stripe checkout session."""
    try:
        # Use the existing stripe checkout functionality
        from routes.payments import create_checkout_session
        return await create_checkout_session(
            CheckoutSessionRequest(**payment_data),
            db,
            current_user
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Stripe checkout failed: {str(e)}")

@router.post("/paypal/create")
async def create_paypal_payment(
    payment_data: Dict[str, Any],
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: Optional[UserResponse] = None
):
    """Create PayPal payment."""
    try:
        # Mock PayPal implementation - replace with actual PayPal SDK
        amount = payment_data.get("amount")
        currency = payment_data.get("currency", "EUR").upper()
        
        # Create payment transaction record
        payment_transaction = PaymentTransaction(
            user_id=current_user.id if current_user else None,
            user_email=current_user.email if current_user else None,
            session_id=f"paypal_{datetime.utcnow().timestamp()}",
            amount=amount,
            currency=currency,
            status=PaymentStatus.PENDING,
            payment_status="pending",
            metadata={
                "payment_method": "paypal",
                **payment_data.get("metadata", {})
            },
            package_id=payment_data.get("package_id"),
            product_id=payment_data.get("product_id")
        )
        
        await db.payment_transactions.insert_one(payment_transaction.dict())
        
        # Mock PayPal approval URL - replace with actual PayPal create payment
        approval_url = f"https://www.paypal.com/checkoutnow?token=mock_paypal_token_{payment_transaction.id}"
        
        return {
            "approval_url": approval_url,
            "payment_id": payment_transaction.id,
            "status": "created"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PayPal payment failed: {str(e)}")

@router.post("/card/process")
async def process_card_payment(
    payment_data: Dict[str, Any],
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: Optional[UserResponse] = None
):
    """Process direct card payment."""
    try:
        # Mock card processing - replace with actual payment processor
        amount = payment_data.get("amount")
        currency = payment_data.get("currency", "EUR").upper()
        card_data = payment_data.get("card_data", {})
        
        # Basic card validation (in real implementation, use proper validation)
        if not card_data.get("cardNumber") or not card_data.get("cvv"):
            raise HTTPException(status_code=400, detail="Invalid card details")
        
        # Create payment transaction record
        payment_transaction = PaymentTransaction(
            user_id=current_user.id if current_user else None,
            user_email=current_user.email if current_user else None,
            session_id=f"card_{datetime.utcnow().timestamp()}",
            amount=amount,
            currency=currency,
            status=PaymentStatus.PENDING,
            payment_status="processing",
            metadata={
                "payment_method": "card",
                "card_last4": card_data.get("cardNumber", "")[-4:],
                **payment_data.get("metadata", {})
            },
            package_id=payment_data.get("package_id"),
            product_id=payment_data.get("product_id")
        )
        
        await db.payment_transactions.insert_one(payment_transaction.dict())
        
        # Mock successful processing - replace with actual payment processor
        await db.payment_transactions.update_one(
            {"id": payment_transaction.id},
            {
                "$set": {
                    "status": PaymentStatus.PAID,
                    "payment_status": "paid",
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        # Process successful payment (create subscription/order)
        from routes.payments import process_successful_payment
        mock_checkout_status = type('obj', (object,), {
            'payment_status': 'paid',
            'amount_total': int(amount * 100),  # Convert to cents
            'currency': currency.lower(),
            'metadata': payment_transaction.metadata
        })
        
        await process_successful_payment(db, payment_transaction.dict(), mock_checkout_status)
        
        return {
            "payment_id": payment_transaction.id,
            "status": "paid",
            "message": "Payment processed successfully"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Card payment failed: {str(e)}")

@router.post("/santander/create")
async def create_santander_payment(
    payment_data: Dict[str, Any],
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: Optional[UserResponse] = None
):
    """Create Santander Webshop payment (Future Implementation)."""
    # This is a placeholder for future Santander Webshop API integration
    raise HTTPException(
        status_code=501, 
        detail="Santander Webshop payment method is not yet implemented. Coming soon!"
    )
    
    # Future implementation will look like this:
    # try:
    #     amount = payment_data.get("amount")
    #     currency = payment_data.get("currency", "EUR").upper()
    #     
    #     # Initialize Santander Webshop API
    #     santander_api = SantanderWebshopAPI(
    #         merchant_id=os.environ.get("SANTANDER_MERCHANT_ID"),
    #         api_key=os.environ.get("SANTANDER_API_KEY")
    #     )
    #     
    #     # Create payment transaction
    #     payment_transaction = PaymentTransaction(
    #         user_id=current_user.id if current_user else None,
    #         user_email=current_user.email if current_user else None,
    #         session_id=f"santander_{datetime.utcnow().timestamp()}",
    #         amount=amount,
    #         currency=currency,
    #         status=PaymentStatus.PENDING,
    #         payment_status="pending",
    #         metadata={
    #             "payment_method": "santander",
    #             **payment_data.get("metadata", {})
    #         },
    #         package_id=payment_data.get("package_id"),
    #         product_id=payment_data.get("product_id")
    #     )
    #     
    #     await db.payment_transactions.insert_one(payment_transaction.dict())
    #     
    #     # Create Santander payment
    #     santander_response = await santander_api.create_payment({
    #         "amount": amount,
    #         "currency": currency,
    #         "transaction_id": payment_transaction.id,
    #         "return_url": payment_data.get("success_url"),
    #         "cancel_url": payment_data.get("cancel_url")
    #     })
    #     
    #     return {
    #         "redirect_url": santander_response.redirect_url,
    #         "transaction_id": payment_transaction.id,
    #         "status": "created"
    #     }
    #     
    # except Exception as e:
    #     raise HTTPException(status_code=500, detail=f"Santander payment failed: {str(e)}")

@router.get("/transaction/{transaction_id}/status")
async def get_payment_status(
    transaction_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get payment transaction status."""
    transaction = await db.payment_transactions.find_one({"id": transaction_id})
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    return {
        "transaction_id": transaction["id"],
        "status": transaction["status"],
        "payment_status": transaction["payment_status"],
        "amount": transaction["amount"],
        "currency": transaction["currency"],
        "created_at": transaction["created_at"],
        "updated_at": transaction.get("updated_at")
    }