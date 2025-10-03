import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { paymentsAPI } from '../services/api';
import { CheckCircle, XCircle, Clock, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState('checking');
  const [paymentData, setPaymentData] = useState(null);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      checkPaymentStatus();
    }
  }, [sessionId]);

  const checkPaymentStatus = async (attempt = 1) => {
    const maxAttempts = 5;
    
    try {
      const response = await paymentsAPI.getCheckoutStatus(sessionId);
      const data = response.data;
      
      setPaymentData(data);
      
      if (data.payment_status === 'paid') {
        setPaymentStatus('success');
      } else if (data.status === 'expired') {
        setPaymentStatus('expired');
      } else if (attempt < maxAttempts) {
        // Continue polling
        setTimeout(() => checkPaymentStatus(attempt + 1), 2000);
      } else {
        setPaymentStatus('timeout');
      }
    } catch (error) {
      console.error('Error checking payment status:', error);
      if (attempt < maxAttempts) {
        setTimeout(() => checkPaymentStatus(attempt + 1), 2000);
      } else {
        setPaymentStatus('error');
      }
    }
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'success':
        return <CheckCircle className="w-16 h-16 text-green-500" />;
      case 'checking':
        return <Clock className="w-16 h-16 text-blue-500 animate-pulse" />;
      case 'expired':
      case 'error':
      case 'timeout':
        return <XCircle className="w-16 h-16 text-red-500" />;
      default:
        return <Clock className="w-16 h-16 text-gray-500" />;
    }
  };

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case 'success':
        return {
          title: 'Payment Successful!',
          description: 'Thank you for your purchase. Your subscription is now active.',
        };
      case 'checking':
        return {
          title: 'Processing Payment...',
          description: 'Please wait while we confirm your payment.',
        };
      case 'expired':
        return {
          title: 'Payment Session Expired',
          description: 'Your payment session has expired. Please try again.',
        };
      case 'timeout':
        return {
          title: 'Payment Status Check Timeout',
          description: 'We\'re still processing your payment. Please check your email for confirmation.',
        };
      case 'error':
        return {
          title: 'Payment Error',
          description: 'There was an error processing your payment. Please contact support.',
        };
      default:
        return {
          title: 'Checking Payment Status',
          description: 'Please wait...',
        };
    }
  };

  const statusMessage = getStatusMessage();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <div className="flex-1 flex items-center justify-center py-20">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              {getStatusIcon()}
            </div>
            <CardTitle className="text-2xl">{statusMessage.title}</CardTitle>
            <CardDescription className="text-base">
              {statusMessage.description}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {paymentData && paymentStatus === 'success' && (
              <div className="bg-green-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">€{(paymentData.amount_total / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Currency:</span>
                  <span className="font-medium uppercase">{paymentData.currency}</span>
                </div>
                {paymentData.metadata?.package_name && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Package:</span>
                    <span className="font-medium">{paymentData.metadata.package_name}</span>
                  </div>
                )}
              </div>
            )}
            
            <div className="space-y-3 pt-4">
              {paymentStatus === 'success' ? (
                <>
                  <Button asChild className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600">
                    <Link to="/dashboard">
                      Go to Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/">
                      Back to Home
                    </Link>
                  </Button>
                </>
              ) : paymentStatus === 'checking' ? (
                <Button disabled className="w-full">
                  <Clock className="mr-2 h-4 w-4 animate-pulse" />
                  Checking Status...
                </Button>
              ) : (
                <>
                  <Button asChild className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600">
                    <Link to="/packages">
                      Try Again
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/">
                      Back to Home
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Footer />
    </div>
  );
};

export default PaymentSuccess;