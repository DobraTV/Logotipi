# mPWR Media TV - Backend Integration Contracts

## API Contracts

### Authentication APIs
```
POST /api/auth/register
- Body: { email, password, firstName, lastName, phone }
- Response: { user, token, message }

POST /api/auth/login  
- Body: { email, password }
- Response: { user, token, message }

POST /api/auth/logout
- Headers: Authorization: Bearer <token>
- Response: { message }

GET /api/auth/profile
- Headers: Authorization: Bearer <token>
- Response: { user }
```

### Subscription APIs
```
GET /api/packages
- Response: { packages[] }

POST /api/subscriptions/create
- Headers: Authorization: Bearer <token>
- Body: { packageId, paymentMethodId }
- Response: { subscription, paymentIntent }

GET /api/subscriptions/user
- Headers: Authorization: Bearer <token>
- Response: { subscriptions[] }

POST /api/subscriptions/cancel
- Headers: Authorization: Bearer <token>
- Body: { subscriptionId }
- Response: { message }
```

### Channel APIs
```
GET /api/channels
- Query: ?packageId=<id>
- Response: { channels[] }

GET /api/channels/epg
- Query: ?channelId=<id>&date=<date>
- Response: { programs[] }
```

### Payment APIs
```
POST /api/payments/create-intent
- Headers: Authorization: Bearer <token>
- Body: { amount, currency, packageId }
- Response: { clientSecret, paymentIntentId }

POST /api/payments/confirm
- Headers: Authorization: Bearer <token>
- Body: { paymentIntentId, paymentMethodId }
- Response: { subscription, status }
```

### Product APIs
```
GET /api/products
- Response: { products[] }

POST /api/orders/create
- Headers: Authorization: Bearer <token>
- Body: { productId, quantity, shippingAddress }
- Response: { order, paymentIntent }
```

## Mock Data to Replace

### Frontend Mock Files
- `/frontend/src/data/mock.js` - Replace all mock data with API calls
- `mockPackages` → API call to `/api/packages`
- `mockChannels` → API call to `/api/channels`
- `mockProducts` → API call to `/api/products`
- `mockTestimonials` → API call to `/api/testimonials`

### Mock Functionality to Implement
1. **User Registration/Login** - Replace mock authentication
2. **Package Selection** - Connect to real subscription system
3. **Payment Processing** - Integrate Stripe payments
4. **Channel Streaming** - Real channel data and EPG
5. **Order Management** - TV box purchases with real payments

## Backend Implementation Plan

### Database Models
```python
# User Model
class User:
    id, email, password_hash, first_name, last_name, phone
    created_at, updated_at, is_active, subscription_status

# Package Model  
class Package:
    id, name, description, price, currency, period
    channels_count, features[], is_active, created_at

# Subscription Model
class Subscription:
    id, user_id, package_id, stripe_subscription_id
    status, current_period_start, current_period_end
    created_at, updated_at

# Channel Model
class Channel:
    id, name, category, logo_url, stream_url
    package_ids[], is_active, created_at

# Order Model
class Order:
    id, user_id, product_id, quantity, total_amount
    status, shipping_address, created_at
```

### Integration Points
1. **Stripe Integration** - Payment processing and subscription management
2. **JWT Authentication** - Secure API access
3. **Real Channel Data** - Stream URLs and EPG integration
4. **Email Service** - Welcome emails and notifications
5. **Admin Dashboard** - Manage users, packages, channels

### Frontend Integration Changes
1. Create authentication context and protected routes
2. Replace mock data with API calls using axios
3. Add loading states and error handling
4. Implement payment forms with Stripe Elements
5. Add user dashboard for account management

## Security & Performance
- JWT token expiration and refresh
- Input validation and sanitization  
- Rate limiting on API endpoints
- Database connection pooling
- Caching for channel data and EPG
- HTTPS enforcement
- CORS configuration

## Testing Strategy
- Unit tests for all API endpoints
- Integration tests for payment flow
- E2E tests for user registration and subscription
- Load testing for streaming endpoints