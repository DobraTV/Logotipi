import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductShowcase from '../components/ProductShowcase';
import { ShoppingCart } from 'lucide-react';

const Products = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-8">
            <ShoppingCart className="w-4 h-4 mr-2" />
            TV Equipment
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Streaming Devices
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get the most out of mPWR Media TV with our premium Android and MAG TV boxes
          </p>
        </div>
      </section>
      
      <ProductShowcase />
      <Footer />
    </div>
  );
};

export default Products;