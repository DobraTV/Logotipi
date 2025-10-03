import React from 'react';
import { Card, CardContent } from './ui/card';
import { Smartphone, Monitor, Headphones, Tv, Wifi, Shield, Download, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Smartphone,
      title: 'Stream Anywhere',
      description: 'Watch your favorite shows on any device, anywhere, anytime with our mobile apps'
    },
    {
      icon: Monitor,
      title: 'HD Quality',
      description: 'Enjoy crystal-clear HD and 4K streaming quality on all your devices'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our customer support team is available around the clock to help you'
    },
    {
      icon: Tv,
      title: 'Multi-Device',
      description: 'Stream on multiple devices simultaneously with family sharing'
    },
    {
      icon: Wifi,
      title: 'Fast Streaming',
      description: 'Optimized for fast loading and smooth playback on any connection'
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Your data and privacy are protected with enterprise-grade security'
    },
    {
      icon: Download,
      title: 'Offline Viewing',
      description: 'Download content to watch offline when you\'re on the go'
    },
    {
      icon: Users,
      title: 'Family Profiles',
      description: 'Create individual profiles for each family member with personalized content'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why choose mPWR Media TV?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience entertainment like never before with our cutting-edge features and technology
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-gray-50 hover:bg-white">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to get started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of satisfied customers and experience the future of entertainment
            </p>
            <button className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              Start Your Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;