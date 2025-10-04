import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CreditCard, Wallet, Building, Check } from 'lucide-react';
import { PaymentProviderFactory, PAYMENT_PROVIDERS } from '../services/paymentProviders';

const PaymentMethodSelector = ({ onMethodSelect, selectedMethod }) => {
  const paymentProviders = PaymentProviderFactory.getAllProviders();

  const getIcon = (iconName) => {
    const icons = {
      CreditCard,
      Wallet,
      Building,
    };
    const Icon = icons[iconName] || CreditCard;
    return Icon;
  };

  const availableMethods = [
    {
      id: PAYMENT_PROVIDERS.STRIPE,
      provider: paymentProviders[PAYMENT_PROVIDERS.STRIPE],
      popular: true,
      features: ['Instant processing', 'Secure encryption', 'Global acceptance']
    },
    {
      id: PAYMENT_PROVIDERS.PAYPAL,
      provider: paymentProviders[PAYMENT_PROVIDERS.PAYPAL],
      popular: false,
      features: ['PayPal protection', 'No card details needed', 'Buyer protection']
    },
    {
      id: PAYMENT_PROVIDERS.CARD,
      provider: paymentProviders[PAYMENT_PROVIDERS.CARD],
      popular: false,
      features: ['Direct card payment', 'Save card details', 'Fast checkout']
    },
    // Santander will be available when implemented
    // {
    //   id: PAYMENT_PROVIDERS.SANTANDER,
    //   provider: paymentProviders[PAYMENT_PROVIDERS.SANTANDER],
    //   popular: false,
    //   features: ['Bank-grade security', 'Spanish banking', 'Local support']
    // }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Choose Payment Method
      </h3>
      
      <div className="grid grid-cols-1 gap-3">
        {availableMethods.map((method) => {
          const Icon = getIcon(method.provider.icon);
          const isSelected = selectedMethod === method.id;
          
          return (
            <Card 
              key={method.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                isSelected 
                  ? 'border-2 border-red-500 bg-red-50' 
                  : 'border border-gray-200 hover:border-red-300'
              }`}
              onClick={() => onMethodSelect(method.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isSelected 
                        ? 'bg-red-100' 
                        : 'bg-gray-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        isSelected 
                          ? 'text-red-600' 
                          : 'text-gray-600'
                      }`} />
                    </div>
                    
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">
                          {method.provider.name}
                        </span>
                        {method.popular && (
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            Popular
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {method.provider.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {isSelected && (
                      <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Payment method features */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {method.features.map((feature, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Security Notice */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex items-start space-x-2">
          <div className="w-5 h-5 text-green-600 mt-0.5">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1L5 6v4c0 5.55 3.84 9.74 9 9.74s9-4.19 9-9.74V6l-5-5-4 1zm0 2.55L13.64 6H6.36L10 3.55zM17 10c0 4.42-2.83 7.75-7 7.75S3 14.42 3 10V7h14v3z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Your payment is secure
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              All transactions are encrypted and processed through secure payment gateways. 
              Your payment information is never stored on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodSelector;