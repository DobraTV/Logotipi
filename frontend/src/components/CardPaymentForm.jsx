import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';

const CardPaymentForm = ({ onSubmit, isProcessing, amount, currency = 'EUR' }) => {
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardName: '',
    billingAddress: {
      street: '',
      city: '',
      postalCode: '',
      country: 'ES'
    }
  });
  const [errors, setErrors] = useState({});

  const formatCardNumber = (value) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    // Add spaces every 4 digits
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const validateCardNumber = (number) => {
    const digits = number.replace(/\s/g, '');
    return digits.length >= 13 && digits.length <= 19;
  };

  const validateCVV = (cvv) => {
    return cvv.length >= 3 && cvv.length <= 4;
  };

  const handleInputChange = (field, value) => {
    if (field === 'cardNumber') {
      value = formatCardNumber(value);
    }
    
    setCardData(prev => {
      if (field.includes('.')) {
        const [parent, child] = field.split('.');
        return {
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: value
          }
        };
      }
      return {
        ...prev,
        [field]: value
      };
    });
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!cardData.cardName.trim()) {
      newErrors.cardName = 'Cardholder name is required';
    }
    
    if (!validateCardNumber(cardData.cardNumber)) {
      newErrors.cardNumber = 'Please enter a valid card number';
    }
    
    if (!cardData.expiryMonth) {
      newErrors.expiryMonth = 'Expiry month is required';
    }
    
    if (!cardData.expiryYear) {
      newErrors.expiryYear = 'Expiry year is required';
    }
    
    if (!validateCVV(cardData.cvv)) {
      newErrors.cvv = 'Please enter a valid CVV';
    }
    
    if (!cardData.billingAddress.street.trim()) {
      newErrors['billingAddress.street'] = 'Billing address is required';
    }
    
    if (!cardData.billingAddress.city.trim()) {
      newErrors['billingAddress.city'] = 'City is required';
    }
    
    if (!cardData.billingAddress.postalCode.trim()) {
      newErrors['billingAddress.postalCode'] = 'Postal code is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(cardData);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return { value: month.toString().padStart(2, '0'), label: month.toString().padStart(2, '0') };
  });

  return (
    <Card className="border-0 shadow-none">
      <CardHeader className="px-0 pb-4">
        <CardTitle className="flex items-center space-x-2">
          <CreditCard className="w-5 h-5" />
          <span>Card Payment</span>
        </CardTitle>
        <div className="text-lg font-semibold">
          Total: {currency} {amount.toFixed(2)}
        </div>
      </CardHeader>
      
      <CardContent className="px-0 space-y-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Card Number */}
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number *</Label>
            <Input
              id="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardData.cardNumber}
              onChange={(e) => handleInputChange('cardNumber', e.target.value)}
              maxLength={19}
              className={errors.cardNumber ? 'border-red-500' : ''}
            />
            {errors.cardNumber && (
              <p className="text-sm text-red-600 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.cardNumber}
              </p>
            )}
          </div>

          {/* Cardholder Name */}
          <div className="space-y-2">
            <Label htmlFor="cardName">Cardholder Name *</Label>
            <Input
              id="cardName"
              type="text"
              placeholder="John Doe"
              value={cardData.cardName}
              onChange={(e) => handleInputChange('cardName', e.target.value)}
              className={errors.cardName ? 'border-red-500' : ''}
            />
            {errors.cardName && (
              <p className="text-sm text-red-600 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.cardName}
              </p>
            )}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Expiry Month *</Label>
              <Select 
                value={cardData.expiryMonth} 
                onValueChange={(value) => handleInputChange('expiryMonth', value)}
              >
                <SelectTrigger className={errors.expiryMonth ? 'border-red-500' : ''}>
                  <SelectValue placeholder="MM" />
                </SelectTrigger>
                <SelectContent>
                  {months.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.expiryMonth && (
                <p className="text-xs text-red-600">{errors.expiryMonth}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label>Expiry Year *</Label>
              <Select 
                value={cardData.expiryYear} 
                onValueChange={(value) => handleInputChange('expiryYear', value)}
              >
                <SelectTrigger className={errors.expiryYear ? 'border-red-500' : ''}>
                  <SelectValue placeholder="YYYY" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.expiryYear && (
                <p className="text-xs text-red-600">{errors.expiryYear}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV *</Label>
              <Input
                id="cvv"
                type="text"
                placeholder="123"
                value={cardData.cvv}
                onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                maxLength={4}
                className={errors.cvv ? 'border-red-500' : ''}
              />
              {errors.cvv && (
                <p className="text-xs text-red-600">{errors.cvv}</p>
              )}
            </div>
          </div>

          {/* Billing Address */}
          <div className="space-y-4 pt-4 border-t">
            <h4 className="font-medium text-gray-900">Billing Address</h4>
            
            <div className="space-y-2">
              <Label htmlFor="street">Street Address *</Label>
              <Input
                id="street"
                type="text"
                placeholder="123 Main Street"
                value={cardData.billingAddress.street}
                onChange={(e) => handleInputChange('billingAddress.street', e.target.value)}
                className={errors['billingAddress.street'] ? 'border-red-500' : ''}
              />
              {errors['billingAddress.street'] && (
                <p className="text-sm text-red-600">{errors['billingAddress.street']}</p>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="Madrid"
                  value={cardData.billingAddress.city}
                  onChange={(e) => handleInputChange('billingAddress.city', e.target.value)}
                  className={errors['billingAddress.city'] ? 'border-red-500' : ''}
                />
                {errors['billingAddress.city'] && (
                  <p className="text-sm text-red-600">{errors['billingAddress.city']}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="postalCode">Postal Code *</Label>
                <Input
                  id="postalCode"
                  type="text"
                  placeholder="28001"
                  value={cardData.billingAddress.postalCode}
                  onChange={(e) => handleInputChange('billingAddress.postalCode', e.target.value)}
                  className={errors['billingAddress.postalCode'] ? 'border-red-500' : ''}
                />
                {errors['billingAddress.postalCode'] && (
                  <p className="text-sm text-red-600">{errors['billingAddress.postalCode']}</p>
                )}
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-start space-x-2">
              <Lock className="w-4 h-4 text-green-600 mt-0.5" />
              <div className="text-sm text-green-800">
                <p className="font-medium">Secure Payment</p>
                <p className="text-xs mt-1">
                  Your card details are encrypted and processed securely. We never store your payment information.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white py-6 font-semibold"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing Payment...
              </>
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                Pay {currency} {amount.toFixed(2)}
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default CardPaymentForm;