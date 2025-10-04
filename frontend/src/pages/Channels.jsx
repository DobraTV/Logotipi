import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { channelsAPI, packagesAPI } from '../services/api';
import { useToast } from '../hooks/use-toast';
import { useAuth } from '../contexts/AuthContext';
import LiveStreamPlayer from '../components/LiveStreamPlayer';
import StreamingInfo from '../components/StreamingInfo';
import { Loader2, Tv, Play, Radio } from 'lucide-react';

const Channels = () => {
  const [channels, setChannels] = useState([]);
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState('all');
  const [loading, setLoading] = useState(true);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [showStreamModal, setShowStreamModal] = useState(false);
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();

  // Stream URLs from your server
  const getStreamUrl = (channelId) => {
    // IMPORTANT: RTMP streams (rtmp://78.46.85.79:1977/static/DobraHD2) 
    // cannot be played directly in web browsers due to Flash deprecation.
    // You need to convert RTMP to HLS format on your server.
    
    // Available stream formats:
    const hlsStreamUrl = 'http://78.46.85.79:8877/DobraHD2/video.m3u8';  // ✅ Works in browsers
    const rtmpStreamUrl = 'rtmp://78.46.85.79:1977/static/DobraHD2';      // ❌ Not supported in browsers
    
    const streamUrls = {
      // Using HLS format - if you need RTMP, convert it to HLS on your server first
      [channelId]: hlsStreamUrl,
    };
    return streamUrls[channelId] || hlsStreamUrl;
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [channelsResponse, packagesResponse] = await Promise.all([
        channelsAPI.getAll(),
        packagesAPI.getAll()
      ]);
      setChannels(channelsResponse.data);
      setPackages(packagesResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to load channels. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredChannels = selectedPackage === 'all' 
    ? channels 
    : channels.filter(channel => channel.package_ids.includes(selectedPackage));

  const handleWatchLive = (channel) => {
    setSelectedChannel(channel);
    setShowStreamModal(true);
  };

  const closeStreamModal = () => {
    setShowStreamModal(false);
    setSelectedChannel(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-red-600" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-8">
            <Tv className="w-4 h-4 mr-2" />
            Channel Guide
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            TV Channels
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our extensive collection of HD channels across all categories
          </p>
        </div>
      </section>
      
      {/* Channel Filters */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setSelectedPackage('all')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedPackage === 'all'
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-red-500 hover:text-red-600'
              }`}
            >
              All Channels
            </button>
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedPackage === pkg.id
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-red-500 hover:text-red-600'
                }`}
              >
                {pkg.name}
              </button>
            ))}
          </div>
          
          {/* Channels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredChannels.map((channel) => (
              <Card key={channel.id} className="group hover:shadow-lg transition-all duration-300 bg-white">
                <CardHeader className="pb-4">
                  <div className="relative mb-4">
                    <img 
                      src={channel.logo_url} 
                      alt={channel.name}
                      className="w-full h-32 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button
                        onClick={() => handleWatchLive(channel)}
                        size="lg"
                        className="bg-white/20 hover:bg-white/30 text-white border-white/50 backdrop-blur-sm"
                      >
                        <Play className="w-6 h-6 mr-2" />
                        Watch Live
                      </Button>
                    </div>
                    
                    {/* Live indicator */}
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-red-600 text-white animate-pulse text-xs">
                        <Radio className="w-3 h-3 mr-1" />
                        LIVE
                      </Badge>
                    </div>
                    
                    {/* Demo badge */}
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-orange-600 text-white text-xs">
                        30min Demo
                      </Badge>
                    </div>
                  </div>
                  
                  <CardTitle className="text-lg font-bold text-gray-900">{channel.name}</CardTitle>
                  <CardDescription className="space-y-3">
                    <Badge variant="secondary" className="mt-2">
                      {channel.category}
                    </Badge>
                    
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-gray-500">HD Quality</span>
                      <Button
                        onClick={() => handleWatchLive(channel)}
                        size="sm"
                        className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Watch
                      </Button>
                    </div>
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          
          {filteredChannels.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No channels found for the selected package.</p>
            </div>
          )}
          
          {/* Technical Streaming Information */}
          <StreamingInfo />
        </div>
      </section>
      
      {/* Live Stream Modal */}
      <Dialog open={showStreamModal} onOpenChange={closeStreamModal}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Radio className="w-5 h-5 text-red-600" />
              <span>Live Stream - {selectedChannel?.name}</span>
            </DialogTitle>
            <DialogDescription>
              {isAuthenticated 
                ? "Enjoy full HD streaming of your selected channel" 
                : "30-minute demo preview available. Subscribe for unlimited access."
              }
            </DialogDescription>
          </DialogHeader>
          
          {selectedChannel && (
            <div className="space-y-4">
              <LiveStreamPlayer 
                channel={selectedChannel}
                streamUrl={getStreamUrl(selectedChannel.id)}
                isDemo={!isAuthenticated}
              />
              
              {/* Channel Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{selectedChannel.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Category: {selectedChannel.category} • HD Quality Stream
                    </p>
                    
                    {isAuthenticated ? (
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="flex items-center text-green-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                          Unlimited Access
                        </span>
                        <span className="text-gray-500">Full HD • No Time Limit</span>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center text-orange-600">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mr-2" />
                            Demo Mode
                          </span>
                          <span className="text-gray-500">30-minute preview</span>
                        </div>
                        
                        <div className="bg-white p-3 rounded border border-orange-200">
                          <p className="text-sm text-gray-700 mb-2">
                            🚀 <strong>Want unlimited access?</strong> Subscribe to any package for:
                          </p>
                          <ul className="text-xs text-gray-600 space-y-1 ml-4">
                            <li>• Unlimited streaming time</li>
                            <li>• All {selectedChannel.package_ids?.length || 1}+ channels</li>
                            <li>• HD/4K quality options</li>
                            <li>• Multi-device support</li>
                          </ul>
                          <Button 
                            size="sm" 
                            className="mt-3 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white"
                            onClick={() => window.location.href = '/packages'}
                          >
                            View Packages from €4.99/month
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <Badge className="bg-red-600 text-white">
                    <Radio className="w-3 h-3 mr-1" />
                    LIVE
                  </Badge>
                </div>
              </div>
              
              {/* Technical Info */}
              <div className="text-xs text-gray-500 space-y-1">
                <p><strong>Stream Format:</strong> HLS (HTTP Live Streaming)</p>
                <p><strong>Quality:</strong> Adaptive bitrate (240p to 1080p HD)</p>
                <p><strong>Compatibility:</strong> All modern browsers and devices</p>
                <p><strong>Network:</strong> Minimum 10 Mbps recommended for HD</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
};

export default Channels;