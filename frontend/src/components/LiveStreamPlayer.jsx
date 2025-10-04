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

  const handlePlay = () => {
    if (timeWatched >= maxDemoTime && isDemo) {
      setError('Demo time limit reached (30 minutes). Subscribe to continue watching!');
      return;
    }

    setShowPlayer(true);
    setIsPlaying(true);
    setError(null);
  };

  const handleStop = () => {
    setShowPlayer(false);
    setIsPlaying(false);
    setTimeWatched(0);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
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
        {showPlayer && !error ? (
          <iframe
            ref={iframeRef}
            src={embedUrl}
            className=\"w-full h-full border-0\"
            allowFullScreen
            allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\"
            title={`${channel.name} Live Stream`}
          />
        ) : (
          <div className=\"w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-black\">
            {!error ? (
              <Button
                onClick={handlePlay}
                size=\"lg\"
                className=\"bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white px-8 py-4 text-lg font-semibold\"
                disabled={isDemo && timeWatched >= maxDemoTime}
              >
                <Play className=\"w-8 h-8 mr-3\" />
                {isDemo ? 'Start 30min Demo' : 'Watch Live'}
              </Button>
            ) : (
              <div className=\"text-white text-center p-4\">
                <p className=\"text-lg font-semibold mb-4\">⚠️ {error}</p>
                {error.includes('Subscribe') ? (
                  <Button 
                    className=\"bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white\"
                    onClick={() => window.location.href = '/packages'}
                  >
                    Subscribe Now
                  </Button>
                ) : (
                  <Button 
                    onClick={() => {setError(null); setShowPlayer(false);}}
                    variant=\"outline\"
                    className=\"text-white border-white hover:bg-white hover:text-black\"
                  >
                    Try Again
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
        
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