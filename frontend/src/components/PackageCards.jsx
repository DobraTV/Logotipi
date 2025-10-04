import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Check, Star, Tv, Smartphone, Monitor, Clock, Loader2 } from 'lucide-react';
import { packagesAPI } from '../services/api';
import PaymentModal from './PaymentModal';
import { useToast } from '../hooks/use-toast';

const PackageCards = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await packagesAPI.getAll();
      setPackages(response.data);
    } catch (error) {
      console.error('Error fetching packages:', error);
      toast({
        title: "Error",
        description: "Failed to load packages. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
    setShowPaymentModal(true);
  };

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-4">
            <Tv className="w-4 h-4 mr-2" />
            Choose Your Package
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perfect plans for every family
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From basic entertainment to premium content, find the perfect package for your needs
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card key={pkg.id} className={`relative transition-all duration-300 hover:shadow-xl ${
              pkg.popular 
                ? 'border-2 border-red-500 shadow-lg scale-105 bg-white' 
                : 'border border-gray-200 hover:border-red-300 bg-white'
            }`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900">{pkg.name}</CardTitle>
                <CardDescription className="text-gray-600 mt-2">{pkg.description}</CardDescription>
                <div className="mt-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">
                      €{pkg.price}
                    </span>
                    <span className="text-gray-500 ml-1">/{pkg.period}</span>
                  </div>
                  {pkg.id === 'basic-package' && (
                    <div className="text-sm text-green-600 mt-1 font-medium">
                      🎉 Best Value!
                    </div>
                  )}
                  {pkg.id === 'premium-package' && (
                    <div className="text-sm text-orange-600 mt-1 font-medium">
                      🎉 Most Popular!
                    </div>
                  )}
                  {pkg.id === 'ultimate-package' && (
                    <div className="text-sm text-purple-600 mt-1 font-medium">
                      🎉 Premium Experience!
                    </div>
                  )}
                  <div className="text-sm text-gray-500 mt-1">
                    {pkg.channels} HD channels included
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {pkg.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-6">
                <Button 
                  onClick={() => handleSelectPackage(pkg)}
                  className={`w-full py-6 font-semibold transition-all duration-300 ${
                    pkg.popular 
                      ? 'bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white border-2 border-gray-300 text-gray-900 hover:border-red-500 hover:text-red-600'
                  }`}
                >
                  {pkg.popular ? 'Get Started Now' : 'Choose Plan'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3">
              <Smartphone className="w-6 h-6 text-red-600" />
              <span className="text-gray-700">Mobile Apps Included</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Monitor className="w-6 h-6 text-red-600" />
              <span className="text-gray-700">Multi-Device Streaming</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Clock className="w-6 h-6 text-red-600" />
              <span className="text-gray-700">24/7 Customer Support</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            All plans include a 7-day free trial. Cancel anytime. No hidden fees.
          </p>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        selectedPackage={selectedPackage}
      />
    </section>
  );
};

export default PackageCards;