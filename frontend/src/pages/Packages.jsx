import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PackageCards from '../components/PackageCards';
import { Tv } from 'lucide-react';

const Packages = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-8">
            <Tv className="w-4 h-4 mr-2" />
            Choose Your Package
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            TV Packages & Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the perfect entertainment package for your family with our special launch pricing
          </p>
        </div>
      </section>
      
      <PackageCards />
      <Footer />
    </div>
  );
};

export default Packages;