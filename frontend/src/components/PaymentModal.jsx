import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAuth } from '../contexts/AuthContext';
import { paymentsAPI } from '../services/api';
import { useToast } from '../hooks/use-toast';
import { PaymentProviderFactory, PAYMENT_PROVIDERS } from '../services/paymentProviders';
import PaymentMethodSelector from './PaymentMethodSelector';
import CardPaymentForm from './CardPaymentForm';
import { Loader2, CreditCard, Check, ArrowLeft } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, selectedPackage, selectedProduct }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(PAYMENT_PROVIDERS.STRIPE);
  const [currentStep, setCurrentStep] = useState('method-selection'); // 'method-selection', 'payment-form'
  const [availablePaymentMethods, setAvailablePaymentMethods] = useState({});
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      fetchAvailablePaymentMethods();
    }
  }, [isOpen]);

  const fetchAvailablePaymentMethods = async () => {
    try {
      const response = await paymentsAPI.getAvailablePaymentMethods('EUR');
      setAvailablePaymentMethods(response.data.available_methods);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
    }
  };

  const handlePaymentMethodSelect = (method) => {
    setSelectedPaymentMethod(method);
    if (method === PAYMENT_PROVIDERS.CARD) {
      setCurrentStep('payment-form');
    } else {
      setCurrentStep('method-selection');
    }
  };

  const handlePayment = async (cardData = null) => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to continue with your purchase.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsProcessing(true);
      
      const currentUrl = window.location.origin;
      const successUrl = `${currentUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`;
      const cancelUrl = `${currentUrl}/payment-canceled`;
      
      const item = selectedPackage || selectedProduct;
      const amount = item.price;
      
      const basePaymentData = {
        amount,
        currency: 'EUR',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          payment_method: selectedPaymentMethod,
          item_name: item.name,
          item_type: selectedPackage ? 'subscription' : 'product'
        }
      };
      
      if (selectedPackage) {
        basePaymentData.package_id = selectedPackage.id;
      } else if (selectedProduct) {
        basePaymentData.product_id = selectedProduct.id;
        basePaymentData.quantity = 1;
      }

      let response;
      
      switch (selectedPaymentMethod) {
        case PAYMENT_PROVIDERS.STRIPE:
          response = await paymentsAPI.createStripeCheckout(basePaymentData);
          window.location.href = response.data.url;
          break;
          
        case PAYMENT_PROVIDERS.PAYPAL:
          response = await paymentsAPI.createPayPalPayment(basePaymentData);
          window.location.href = response.data.approval_url;
          break;
          
        case PAYMENT_PROVIDERS.CARD:
          if (!cardData) {
            throw new Error('Card data is required');
          }
          response = await paymentsAPI.createCardPayment({
            ...basePaymentData,
            card_data: cardData
          });
          
          toast({
            title: "Payment Successful!",
            description: "Your payment has been processed successfully.",
          });
          
          // Redirect to success page
          setTimeout(() => {
            window.location.href = `${currentUrl}/payment-success?payment_id=${response.data.payment_id}`;
          }, 1000);
          break;
          
        case PAYMENT_PROVIDERS.SANTANDER:
          response = await paymentsAPI.createSantanderPayment(basePaymentData);
          window.location.href = response.data.redirect_url;
          break;
          
        default:
          throw new Error('Unsupported payment method');
      }
      
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: error.response?.data?.detail || "Failed to process payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQuickPayment = async (method) => {
    setSelectedPaymentMethod(method);
    await handlePayment();
  };

  const item = selectedPackage || selectedProduct;
  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Your Purchase</DialogTitle>
          <DialogDescription>
            You're about to purchase {selectedPackage ? 'a subscription to' : ''} {item.name}
          </DialogDescription>
        </DialogHeader>
        
        <Card className="border-0 shadow-none">
          <CardHeader className="px-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{item.name}</CardTitle>
              {selectedPackage?.is_popular && (
                <Badge className="bg-gradient-to-r from-red-600 to-orange-500 text-white">
                  Most Popular
                </Badge>
              )}
            </div>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
          
          <CardContent className="px-0 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total:</span>
              <span>
                €{item.price}{selectedPackage ? `/${item.period}` : ''}
              </span>
            </div>
            
            {selectedPackage && (
              <div className="space-y-2">
                <h4 className="font-medium">What's included:</h4>
                <ul className="space-y-1">
                  {item.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                  {item.features.length > 3 && (
                    <li className="text-sm text-gray-500">+ {item.features.length - 3} more features</li>
                  )}
                </ul>
              </div>
            )}
            
            <div className="pt-4 space-y-3">
              <Button 
                onClick={handlePayment} 
                className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white" 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pay with Stripe
                  </>
                )}
              </Button>
              
              <div className="text-xs text-gray-500 text-center">
                Secure payment powered by Stripe
                {selectedPackage && <><br />Cancel anytime</>}
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;