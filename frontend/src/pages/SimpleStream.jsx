import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import StreamPlayer from '../components/StreamPlayer';

const SimpleStream = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Live Stream Test
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Testing your DobraHD2 embed stream
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Badge className="bg-red-600 text-white animate-pulse">
                    🔴 LIVE
                  </Badge>
                  <span>DobraHD2 Stream</span>
                </CardTitle>
                <CardDescription>
                  Direct embed from: http://78.46.85.79:8877/DobraHD2/embed.html
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    src="http://78.46.85.79:8877/DobraHD2/embed.html"
                    className="w-full h-full border-0"
                    allowFullScreen
                    allow="autoplay; fullscreen; encrypted-media"
                    title="DobraHD2 Live Stream"
                  />
                </div>
                
                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-semibold text-green-800 mb-2">Stream Information:</h3>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• <strong>URL:</strong> http://78.46.85.79:8877/DobraHD2/embed.html</li>
                    <li>• <strong>Format:</strong> Iframe Embed</li>
                    <li>• <strong>Status:</strong> Ready for integration</li>
                    <li>• <strong>Fullscreen:</strong> Supported</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default SimpleStream;