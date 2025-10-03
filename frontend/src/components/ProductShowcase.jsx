import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tv, Wifi, Monitor, Zap, Loader2 } from 'lucide-react';
import { productsAPI } from '../services/api';
import PaymentModal from './PaymentModal';
import { useToast } from '../hooks/use-toast';

const ProductShowcase = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: "Error",
        description: "Failed to load products. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setShowPaymentModal(true);
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-4">
            <Tv className="w-4 h-4 mr-2" />
            TV Equipment
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Professional streaming devices
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get the most out of mPWR Media TV with our premium streaming devices
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-gray-50 to-white">
              <CardHeader className="pb-4">
                <div className="relative mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 right-3 bg-gradient-to-r from-red-600 to-orange-500 text-white">
                    Professional
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{product.name}</CardTitle>
                <CardDescription className="text-gray-600">{product.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    €{product.price}
                  </span>
                  <span className="text-sm text-gray-500">One-time payment</span>
                </div>
                
                <div className="space-y-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                <Button 
                  onClick={() => handleSelectProduct(product)}
                  className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-semibold py-6"
                >
                  Order Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Professional Installation Service</h3>
                <p className="text-gray-300 mb-6">
                  Our certified technicians will install and configure your TV box for optimal performance. 
                  Professional setup included with every purchase.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <Zap className="w-4 h-4 text-orange-500 mr-2" />
                    Same-day installation available
                  </li>
                  <li className="flex items-center text-sm">
                    <Monitor className="w-4 h-4 text-orange-500 mr-2" />
                    Complete setup and configuration
                  </li>
                  <li className="flex items-center text-sm">
                    <Wifi className="w-4 h-4 text-orange-500 mr-2" />
                    Network optimization included
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">€80.00</div>
                <div className="text-gray-300 text-sm mb-4">Professional Installation</div>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  Schedule Installation
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Payment Modal */}
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          selectedProduct={selectedProduct}
        />
      </div>
    </section>
  );
};

export default ProductShowcase;