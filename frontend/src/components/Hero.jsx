import React from 'react';
import { Button } from './ui/button';
import { Play, Star, Users, Tv, Globe } from 'lucide-react';
import { mockStats } from '../data/mock';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-50/30 to-orange-50/30" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-red-100/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-orange-100/20 to-transparent rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium">
                <Star className="w-4 h-4 mr-2" />
                #1 Streaming Platform
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                The best entertainment,
                <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent"> anywhere</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Enjoy the latest movies, series, and live TV with over 250 HD channels. 
                Your favorite entertainment is wherever you are.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {mockStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Start Free Trial
              </Button>
              <Button variant="outline" className="border-2 border-gray-300 hover:border-red-500 px-8 py-6 text-lg font-semibold hover:text-red-600 transition-all duration-300">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                100K+ subscribers
              </div>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                Available in 50+ countries
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl">
              {/* TV Screen */}
              <div className="bg-black rounded-lg aspect-video relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1758577515339-93872db0d37e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxzdHJlYW1pbmclMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzU5NTAzNTg1fDA&ixlib=rb-4.1.0&q=85&w=600&h=400&fit=crop" 
                  alt="mPWR Media TV Streaming Interface"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-sm opacity-75">Now Streaming</div>
                  <div className="text-lg font-semibold">mPWR Media TV</div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                    LIVE
                  </div>
                </div>
              </div>
              
              {/* Channel indicators */}
              <div className="flex justify-center mt-4 space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === 3 ? 'bg-red-500' : 'bg-gray-500'}`} />
                ))}
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3">
              <Tv className="w-6 h-6 text-red-600" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg shadow-lg p-3">
              <div className="text-xs font-medium">250+ Channels</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;