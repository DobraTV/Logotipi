from fastapi import APIRouter, Depends, HTTPException, Request, Header
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import Optional
from datetime import datetime
import os
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest
from models import CheckoutRequest, PaymentTransaction, PaymentStatus, UserResponse
from database import get_database
from auth import get_current_active_user

router = APIRouter(prefix="/payments", tags=["payments"])

# Initialize Stripe
stripe_api_key = os.environ.get("STRIPE_API_KEY")

@router.post("/checkout/session")
async def create_checkout_session(
    request: CheckoutRequest,
    db: AsyncIOMotorDatabase = Depends(get_database),
    current_user: Optional[UserResponse] = None
):
    """Create a Stripe checkout session."""
    try:
        # Try to get current user if authenticated
        try:
            current_user = await get_current_active_user(db)
        except:
            current_user = None
        
        # Determine what we're purchasing
        amount = None
        currency = "eur"
        metadata = {"source": "web_checkout"}
        
        if request.package_id:
            # Get package details
            package = await db.packages.find_one({"id": request.package_id, "is_active": True})
            if not package:
                raise HTTPException(status_code=404, detail="Package not found")
            
            amount = float(package["price"])
            currency = package["currency"].lower()
            metadata["package_id"] = request.package_id
            metadata["package_name"] = package["name"]
            metadata["type"] = "subscription"
            
        elif request.product_id:
            # Get product details
            product = await db.products.find_one({"id": request.product_id, "is_active": True})
            if not product:
                raise HTTPException(status_code=404, detail="Product not found")
            
            amount = float(product["price"]) * request.quantity
            currency = product["currency"].lower()
            metadata["product_id"] = request.product_id
            metadata["product_name"] = product["name"]
            metadata["quantity"] = str(request.quantity)
            metadata["type"] = "product"
        else:
            raise HTTPException(status_code=400, detail="Either package_id or product_id must be provided")
        
        if current_user:
            metadata["user_id"] = current_user.id
            metadata["user_email"] = current_user.email
        
        # Initialize Stripe checkout
        webhook_url = f"{request.success_url.split('/')[0]}//{request.success_url.split('/')[2]}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
        
        # Create checkout session
        checkout_request = CheckoutSessionRequest(
            amount=amount,
            currency=currency,
            success_url=request.success_url,
            cancel_url=request.cancel_url,
            metadata=metadata
        )
        
        session = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        payment_transaction = PaymentTransaction(
            user_id=current_user.id if current_user else None,
            user_email=current_user.email if current_user else None,
            session_id=session.session_id,
            amount=amount,
            currency=currency,
            status=PaymentStatus.PENDING,
            payment_status="pending",
            metadata=metadata,
            package_id=request.package_id,
            product_id=request.product_id
        )
        
        await db.payment_transactions.insert_one(payment_transaction.dict())
        
        return {
            "url": session.url,
            "session_id": session.session_id
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating checkout session: {str(e)}")

@router.get("/checkout/status/{session_id}")
async def get_checkout_status(
    session_id: str,
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get checkout session status and update database."""
    try:
        # Get payment transaction from database
        payment_transaction = await db.payment_transactions.find_one({"session_id": session_id})
        if not payment_transaction:
            raise HTTPException(status_code=404, detail="Payment transaction not found")
        
        # Initialize Stripe checkout
        webhook_url = ""  # Not needed for status check
        stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
        
        # Get status from Stripe
        checkout_status = await stripe_checkout.get_checkout_status(session_id)
        
        # Update payment transaction if status changed
        if payment_transaction["payment_status"] != checkout_status.payment_status:
            await db.payment_transactions.update_one(
                {"session_id": session_id},
                {
                    "$set": {
                        "payment_status": checkout_status.payment_status,
                        "status": PaymentStatus.PAID if checkout_status.payment_status == "paid" else PaymentStatus.PENDING,
                        "updated_at": datetime.utcnow()
                    }
                }
            )
            
            # If payment is successful, create subscription or order
            if checkout_status.payment_status == "paid" and payment_transaction["status"] != PaymentStatus.PAID:
                await process_successful_payment(db, payment_transaction, checkout_status)
        
        return {
            "status": checkout_status.status,
            "payment_status": checkout_status.payment_status,
            "amount_total": checkout_status.amount_total,
            "currency": checkout_status.currency,
            "metadata": checkout_status.metadata
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error checking payment status: {str(e)}")

async def process_successful_payment(db: AsyncIOMotorDatabase, payment_transaction: dict, checkout_status: CheckoutStatusResponse):
    """Process successful payment by creating subscription or order."""
    try:
        metadata = checkout_status.metadata
        
        if metadata.get("type") == "subscription" and payment_transaction.get("package_id"):
            # Create subscription
            from models import Subscription, SubscriptionStatus
            from datetime import datetime, timedelta
            
            # Check if subscription already exists for this payment
            existing_subscription = await db.subscriptions.find_one({
                "user_id": payment_transaction["user_id"],
                "package_id": payment_transaction["package_id"],
                "status": SubscriptionStatus.ACTIVE
            })
            
            if not existing_subscription:
                subscription = Subscription(
                    user_id=payment_transaction["user_id"],
                    package_id=payment_transaction["package_id"],
                    status=SubscriptionStatus.ACTIVE,
                    current_period_start=datetime.utcnow(),
                    current_period_end=datetime.utcnow() + timedelta(days=30)  # 1 month
                )
                
                await db.subscriptions.insert_one(subscription.dict())
                
                # Update user subscription status
                await db.users.update_one(
                    {"id": payment_transaction["user_id"]},
                    {"$set": {"subscription_status": SubscriptionStatus.ACTIVE}}
                )
        
        elif metadata.get("type") == "product" and payment_transaction.get("product_id"):
            # Create order
            from models import Order, OrderStatus
            
            order = Order(
                user_id=payment_transaction["user_id"],
                product_id=payment_transaction["product_id"],
                quantity=int(metadata.get("quantity", 1)),
                total_amount=checkout_status.amount_total / 100,  # Convert from cents
                status=OrderStatus.PROCESSING,
                shipping_address={"address": "To be collected"},  # Placeholder
                payment_transaction_id=payment_transaction["id"]
            )
            
            await db.orders.insert_one(order.dict())
            
    except Exception as e:
        print(f"Error processing successful payment: {str(e)}")

@router.post("/webhook/stripe")
async def stripe_webhook(
    request: Request,
    stripe_signature: Optional[str] = Header(None, alias="Stripe-Signature"),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Handle Stripe webhooks."""
    try:
        body = await request.body()
        
        # Initialize Stripe checkout
        webhook_url = ""  # Not needed for webhook handling
        stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
        
        # Handle webhook
        webhook_response = await stripe_checkout.handle_webhook(body, stripe_signature)
        
        # Update payment transaction based on webhook
        if webhook_response.session_id:
            payment_transaction = await db.payment_transactions.find_one({
                "session_id": webhook_response.session_id
            })
            
            if payment_transaction:
                await db.payment_transactions.update_one(
                    {"session_id": webhook_response.session_id},
                    {
                        "$set": {
                            "payment_status": webhook_response.payment_status,
                            "status": PaymentStatus.PAID if webhook_response.payment_status == "paid" else PaymentStatus.PENDING,
                            "updated_at": datetime.utcnow()
                        }
                    }
                )
        
        return {"status": "success"}
        
    except Exception as e:
        print(f"Webhook error: {str(e)}")
        raise HTTPException(status_code=400, detail="Webhook processing failed")