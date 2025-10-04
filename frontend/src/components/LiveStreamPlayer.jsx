import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Play, Pause, Volume2, VolumeX, Maximize, Clock } from 'lucide-react';

const LiveStreamPlayer = ({ channel, embedUrl, isDemo = true, streamUrl }) => {
  const iframeRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState(null);
  const [timeWatched, setTimeWatched] = useState(0);
  const [maxDemoTime] = useState(30 * 60); // 30 minutes in seconds
  const [showPlayer, setShowPlayer] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying && isDemo) {
      interval = setInterval(() => {
        setTimeWatched(prev => {
          if (prev >= maxDemoTime) {
            handleStop();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isDemo, maxDemoTime]);

  const initializePlayer = async () => {
    if (!videoRef.current || !streamUrl) return;

    try {
      setIsLoading(true);
      setError(null);

      // Check if browser supports HLS natively (Safari, iOS)
      if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
        console.log('Native HLS support detected');
        videoRef.current.src = streamUrl;
      } else {
        // For other browsers, try to load HLS using native HTML5 video
        // Most modern browsers now support HLS natively
        console.log('Using HTML5 video for HLS stream');
        videoRef.current.src = streamUrl;
      }
      
      // Set video properties for better streaming
      videoRef.current.crossOrigin = 'anonymous';
      videoRef.current.preload = 'metadata';
      
      // Add error handling
      videoRef.current.onerror = (e) => {
        console.error('Video error:', e);
        setError('Stream temporarily unavailable. Please try again.');
        setIsLoading(false);
      };
      
      videoRef.current.onloadstart = () => {
        console.log('Stream loading started');
      };
      
      videoRef.current.oncanplay = () => {
        console.log('Stream ready to play');
        setIsLoading(false);
      };
      
      videoRef.current.load();
      
    } catch (err) {
      console.error('Initialize player error:', err);
      setError('Failed to initialize stream player');
      setIsLoading(false);
    }
  };

  const handlePlay = async () => {
    if (!videoRef.current) return;
    
    if (timeWatched >= maxDemoTime && isDemo) {
      setError('Demo time limit reached (30 minutes). Subscribe to continue watching!');
      return;
    }

    try {
      if (!videoRef.current.src) {
        await initializePlayer();
      }
      
      await videoRef.current.play();
      setIsPlaying(true);
      setError(null);
    } catch (err) {
      setError('Failed to start playback');
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const remainingTime = maxDemoTime - timeWatched;

  return (
    <Card className=\"overflow-hidden\">
      <div className=\"relative bg-black aspect-video\">
        <video
          ref={videoRef}
          className=\"w-full h-full object-cover\"
          onEnded={() => setIsPlaying(false)}
          onError={() => setError('Playback error occurred')}
        />
        
        {/* Overlay Controls */}
        <div className=\"absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center\">
          <div className=\"flex items-center space-x-4\">
            {!isPlaying ? (
              <Button
                onClick={handlePlay}
                size=\"lg\"
                className=\"bg-white/20 hover:bg-white/30 text-white border-white/50\"
                disabled={isLoading || (isDemo && timeWatched >= maxDemoTime)}
              >
                {isLoading ? (
                  <div className=\"animate-spin rounded-full h-6 w-6 border-b-2 border-white\" />
                ) : (
                  <Play className=\"w-6 h-6\" />
                )}
              </Button>
            ) : (
              <Button
                onClick={handlePause}
                size=\"lg\"
                className=\"bg-white/20 hover:bg-white/30 text-white border-white/50\"
              >
                <Pause className=\"w-6 h-6\" />
              </Button>
            )}
            
            <Button
              onClick={toggleMute}
              size=\"lg\"
              className=\"bg-white/20 hover:bg-white/30 text-white border-white/50\"
            >
              {isMuted ? <VolumeX className=\"w-6 h-6\" /> : <Volume2 className=\"w-6 h-6\" />}
            </Button>
            
            <Button
              onClick={() => videoRef.current?.requestFullscreen()}
              size=\"lg\"
              className=\"bg-white/20 hover:bg-white/30 text-white border-white/50\"
            >
              <Maximize className=\"w-6 h-6\" />
            </Button>
          </div>
        </div>
        
        {/* Live Badge */}
        <div className=\"absolute top-4 left-4\">
          <Badge className=\"bg-red-600 text-white animate-pulse\">
            🔴 LIVE
          </Badge>
        </div>
        
        {/* Demo Timer */}
        {isDemo && (
          <div className=\"absolute top-4 right-4\">
            <Badge className=\"bg-black/70 text-white\">
              <Clock className=\"w-3 h-3 mr-1\" />
              Demo: {formatTime(remainingTime)} left
            </Badge>
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className=\"absolute inset-0 bg-black/80 flex items-center justify-center\">
            <div className=\"text-white text-center p-4\">
              <p className=\"text-lg font-semibold mb-2\">⚠️ {error}</p>
              {error.includes('Subscribe') && (
                <Button className=\"bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white\">
                  Subscribe Now
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      
      <CardContent className=\"p-4\">
        <div className=\"flex items-center justify-between\">
          <div>
            <h3 className=\"font-semibold text-gray-900\">{channel.name}</h3>
            <p className=\"text-sm text-gray-600\">{channel.category} • HD Quality</p>
          </div>
          
          {isDemo && (
            <div className=\"text-right\">
              <p className=\"text-xs text-gray-500\">Demo Stream</p>
              <p className=\"text-xs text-red-600 font-medium\">
                Subscribe for full access
              </p>
            </div>
          )}
        </div>
        
        {isDemo && timeWatched > 0 && (
          <div className=\"mt-3\">
            <div className=\"w-full bg-gray-200 rounded-full h-2\">
              <div 
                className=\"bg-gradient-to-r from-red-600 to-orange-500 h-2 rounded-full transition-all duration-300\"
                style={{ width: `${(timeWatched / maxDemoTime) * 100}%` }}
              />
            </div>
            <div className=\"flex justify-between text-xs text-gray-500 mt-1\">
              <span>Watched: {formatTime(timeWatched)}</span>
              <span>Demo limit: {formatTime(maxDemoTime)}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveStreamPlayer;"