#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for mPWR Media TV
Tests all backend endpoints including health, packages, products, channels, testimonials, auth, payments, and subscriptions.
"""

import asyncio
import aiohttp
import json
import sys
from typing import Dict, Any, Optional
from datetime import datetime

# Backend URL from frontend .env
BACKEND_URL = "https://tv-subscription-2.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.session = None
        self.auth_token = None
        self.test_user_data = {
            "email": "john.doe@mpwrmedia.com",
            "password": "SecurePass123",
            "first_name": "John",
            "last_name": "Doe",
            "phone": "+1234567890"
        }
        self.test_results = []
        
    async def __aenter__(self):
        self.session = aiohttp.ClientSession()
        return self
        
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()
    
    def log_test(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        if response_data and not success:
            print(f"   Response: {response_data}")
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })
        print()
    
    async def make_request(self, method: str, endpoint: str, data: Dict = None, headers: Dict = None) -> tuple:
        """Make HTTP request and return (success, response_data, status_code)"""
        url = f"{BACKEND_URL}{endpoint}"
        
        # Add auth header if token exists
        if self.auth_token and headers is None:
            headers = {"Authorization": f"Bearer {self.auth_token}"}
        elif self.auth_token and headers:
            headers["Authorization"] = f"Bearer {self.auth_token}"
        
        try:
            async with self.session.request(method, url, json=data, headers=headers) as response:
                try:
                    response_data = await response.json()
                except:
                    response_data = await response.text()
                
                return response.status < 400, response_data, response.status
        except Exception as e:
            return False, str(e), 0
    
    async def test_health_endpoints(self):
        """Test basic health endpoints"""
        print("🔍 Testing Health Endpoints...")
        
        # Test root endpoint
        success, data, status = await self.make_request("GET", "/")
        expected_message = "mPWR Media TV API is running"
        if success and isinstance(data, dict) and data.get("message") == expected_message:
            self.log_test("Root endpoint (/api/)", True, f"Status: {status}")
        else:
            self.log_test("Root endpoint (/api/)", False, f"Status: {status}", data)
        
        # Test health endpoint
        success, data, status = await self.make_request("GET", "/health")
        if success and isinstance(data, dict) and data.get("status") == "healthy":
            self.log_test("Health endpoint (/api/health)", True, f"Status: {status}")
        else:
            self.log_test("Health endpoint (/api/health)", False, f"Status: {status}", data)
    
    async def test_packages_api(self):
        """Test packages API"""
        print("📦 Testing Packages API...")
        
        success, data, status = await self.make_request("GET", "/packages/")
        if success and isinstance(data, list) and len(data) == 3:
            # Check for expected packages
            package_names = [pkg.get("name", "") for pkg in data]
            expected_packages = ["Basic Package", "Premium Package", "Ultimate Package"]
            expected_prices = [15.00, 29.99, 49.99]
            
            all_packages_found = all(name in package_names for name in expected_packages)
            prices_correct = all(any(pkg.get("price") == price for pkg in data) for price in expected_prices)
            
            if all_packages_found and prices_correct:
                self.log_test("Packages API (/api/packages/)", True, f"Found {len(data)} packages with correct names and prices")
            else:
                self.log_test("Packages API (/api/packages/)", False, f"Package validation failed. Names: {package_names}")
        else:
            self.log_test("Packages API (/api/packages/)", False, f"Status: {status}, Expected 3 packages", data)
    
    async def test_products_api(self):
        """Test products API"""
        print("🛍️ Testing Products API...")
        
        success, data, status = await self.make_request("GET", "/products/")
        if success and isinstance(data, list) and len(data) == 2:
            # Check for expected products
            product_names = [prod.get("name", "") for prod in data]
            expected_products = ["Android TV Box", "MAG TV Box"]
            expected_prices = [190.00, 212.00]
            
            all_products_found = all(name in product_names for name in expected_products)
            prices_correct = all(any(prod.get("price") == price for prod in data) for price in expected_prices)
            
            if all_products_found and prices_correct:
                self.log_test("Products API (/api/products/)", True, f"Found {len(data)} products with correct names and prices")
            else:
                self.log_test("Products API (/api/products/)", False, f"Product validation failed. Names: {product_names}")
        else:
            self.log_test("Products API (/api/products/)", False, f"Status: {status}, Expected 2 products", data)
    
    async def test_channels_api(self):
        """Test channels API"""
        print("📺 Testing Channels API...")
        
        success, data, status = await self.make_request("GET", "/channels/")
        if success and isinstance(data, list) and len(data) > 0:
            # Check channel structure
            first_channel = data[0]
            required_fields = ["id", "name", "category", "logo_url", "package_ids"]
            has_required_fields = all(field in first_channel for field in required_fields)
            
            if has_required_fields:
                self.log_test("Channels API (/api/channels/)", True, f"Found {len(data)} channels with correct structure")
            else:
                self.log_test("Channels API (/api/channels/)", False, f"Missing required fields in channel data")
        else:
            self.log_test("Channels API (/api/channels/)", False, f"Status: {status}, Expected channels data", data)
    
    async def test_testimonials_api(self):
        """Test testimonials API"""
        print("💬 Testing Testimonials API...")
        
        success, data, status = await self.make_request("GET", "/testimonials/")
        if success and isinstance(data, list) and len(data) > 0:
            # Check testimonial structure
            first_testimonial = data[0]
            required_fields = ["id", "name", "role", "comment", "rating", "avatar_url"]
            has_required_fields = all(field in first_testimonial for field in required_fields)
            
            if has_required_fields:
                self.log_test("Testimonials API (/api/testimonials/)", True, f"Found {len(data)} testimonials with correct structure")
            else:
                self.log_test("Testimonials API (/api/testimonials/)", False, f"Missing required fields in testimonial data")
        else:
            self.log_test("Testimonials API (/api/testimonials/)", False, f"Status: {status}, Expected testimonials data", data)
    
    async def test_user_registration(self):
        """Test user registration"""
        print("👤 Testing User Registration...")
        
        success, data, status = await self.make_request("POST", "/auth/register", self.test_user_data)
        if success and isinstance(data, dict):
            if "token" in data and "user" in data:
                self.auth_token = data["token"]
                self.log_test("User Registration (/api/auth/register)", True, f"User registered successfully, token received")
                return True
            else:
                self.log_test("User Registration (/api/auth/register)", False, f"Missing token or user in response", data)
        else:
            # Check if user already exists
            if status == 400 and "already registered" in str(data).lower():
                self.log_test("User Registration (/api/auth/register)", True, f"User already exists (expected for repeated tests)")
                return False  # Return False so we try login
            else:
                self.log_test("User Registration (/api/auth/register)", False, f"Status: {status}", data)
        return False
    
    async def test_user_login(self):
        """Test user login"""
        print("🔐 Testing User Login...")
        
        login_data = {
            "email": self.test_user_data["email"],
            "password": self.test_user_data["password"]
        }
        
        success, data, status = await self.make_request("POST", "/auth/login", login_data)
        if success and isinstance(data, dict):
            if "token" in data and "user" in data:
                self.auth_token = data["token"]
                self.log_test("User Login (/api/auth/login)", True, f"Login successful, token received")
                return True
            else:
                self.log_test("User Login (/api/auth/login)", False, f"Missing token or user in response", data)
        else:
            self.log_test("User Login (/api/auth/login)", False, f"Status: {status}", data)
        return False
    
    async def test_payment_checkout_package(self):
        """Test payment checkout for package"""
        print("💳 Testing Payment Checkout (Package)...")
        
        # First get a package ID
        success, packages_data, _ = await self.make_request("GET", "/packages/")
        if not success or not packages_data:
            self.log_test("Payment Checkout - Package", False, "Could not fetch packages for testing")
            return
        
        package_id = packages_data[0]["id"]
        checkout_data = {
            "package_id": package_id,
            "success_url": "https://tv-subscription-2.preview.emergentagent.com/success",
            "cancel_url": "https://tv-subscription-2.preview.emergentagent.com/cancel"
        }
        
        success, data, status = await self.make_request("POST", "/payments/checkout/session", checkout_data)
        if success and isinstance(data, dict):
            if "url" in data and "session_id" in data:
                self.log_test("Payment Checkout - Package (/api/payments/checkout/session)", True, f"Checkout session created successfully")
                return data["session_id"]
            else:
                self.log_test("Payment Checkout - Package (/api/payments/checkout/session)", False, f"Missing url or session_id in response", data)
        else:
            self.log_test("Payment Checkout - Package (/api/payments/checkout/session)", False, f"Status: {status}", data)
        return None
    
    async def test_payment_checkout_product(self):
        """Test payment checkout for product"""
        print("🛒 Testing Payment Checkout (Product)...")
        
        # First get a product ID
        success, products_data, _ = await self.make_request("GET", "/products/")
        if not success or not products_data:
            self.log_test("Payment Checkout - Product", False, "Could not fetch products for testing")
            return
        
        product_id = products_data[0]["id"]
        checkout_data = {
            "product_id": product_id,
            "quantity": 1,
            "success_url": "https://tv-subscription-2.preview.emergentagent.com/success",
            "cancel_url": "https://tv-subscription-2.preview.emergentagent.com/cancel"
        }
        
        success, data, status = await self.make_request("POST", "/payments/checkout/session", checkout_data)
        if success and isinstance(data, dict):
            if "url" in data and "session_id" in data:
                self.log_test("Payment Checkout - Product (/api/payments/checkout/session)", True, f"Checkout session created successfully")
                return data["session_id"]
            else:
                self.log_test("Payment Checkout - Product (/api/payments/checkout/session)", False, f"Missing url or session_id in response", data)
        else:
            self.log_test("Payment Checkout - Product (/api/payments/checkout/session)", False, f"Status: {status}", data)
        return None
    
    async def test_subscriptions_endpoints(self):
        """Test subscription endpoints (requires authentication)"""
        print("📋 Testing Subscriptions Endpoints...")
        
        if not self.auth_token:
            self.log_test("Subscriptions - User Subscriptions", False, "No auth token available")
            return
        
        # Test get user subscriptions
        success, data, status = await self.make_request("GET", "/subscriptions/user")
        if success and isinstance(data, list):
            self.log_test("User Subscriptions (/api/subscriptions/user)", True, f"Retrieved {len(data)} subscriptions")
        else:
            self.log_test("User Subscriptions (/api/subscriptions/user)", False, f"Status: {status}", data)
        
        # Test get active subscriptions
        success, data, status = await self.make_request("GET", "/subscriptions/active")
        if success and isinstance(data, list):
            self.log_test("Active Subscriptions (/api/subscriptions/active)", True, f"Retrieved {len(data)} active subscriptions")
        else:
            self.log_test("Active Subscriptions (/api/subscriptions/active)", False, f"Status: {status}", data)
    
    async def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting mPWR Media TV Backend API Tests")
        print(f"🌐 Backend URL: {BACKEND_URL}")
        print("=" * 60)
        
        # Test basic endpoints
        await self.test_health_endpoints()
        await self.test_packages_api()
        await self.test_products_api()
        await self.test_channels_api()
        await self.test_testimonials_api()
        
        # Test authentication
        registration_success = await self.test_user_registration()
        if not registration_success or not self.auth_token:
            # Try login if registration failed (user might already exist) or no token received
            await self.test_user_login()
        
        # Test payment endpoints
        package_session_id = await self.test_payment_checkout_package()
        product_session_id = await self.test_payment_checkout_product()
        
        # Test subscription endpoints (requires auth)
        await self.test_subscriptions_endpoints()
        
        # Print summary
        self.print_summary()
    
    def print_summary(self):
        """Print test summary"""
        print("=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result["success"])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"  - {result['test']}: {result['details']}")
        
        print("\n" + "=" * 60)

async def main():
    """Main test runner"""
    async with BackendTester() as tester:
        await tester.run_all_tests()

if __name__ == "__main__":
    asyncio.run(main())