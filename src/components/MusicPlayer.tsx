import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Repeat, Shuffle, List } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MusicPlayerProps {
  currentSong: {
    title: string;
    artist: string;
    cover: string;
  } | null;
}

export function MusicPlayer({ currentSong }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(240); // 4 minutes in seconds
  const [volume, setVolume] = useState(75);
  const [isLiked, setIsLiked] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-64 right-0 z-20 bg-black/60 backdrop-blur-2xl border-t border-white/10 px-8 py-4">
        <div className="flex items-center justify-center h-20 text-gray-400">
          Select a song to start playing
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-64 right-0 z-20 bg-black/80 backdrop-blur-2xl border-t border-white/10">
      <div className="px-8 py-4">
        {/* Progress Bar */}
        <div className="mb-4">
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={handleProgressChange}
            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white hover:[&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(168, 85, 247) 0%, rgb(168, 85, 247) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.1) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.1) 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-8">
          {/* Song Info */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-14 h-14 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
              <ImageWithFallback
                src={currentSong.cover}
                alt={currentSong.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="truncate">{currentSong.title}</h4>
              <p className="text-sm text-gray-400 truncate">{currentSong.artist}</p>
            </div>
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="flex-shrink-0"
            >
              <Heart 
                className={`w-5 h-5 transition-colors ${isLiked ? 'fill-pink-500 text-pink-500' : 'text-gray-400 hover:text-pink-500'}`} 
              />
            </button>
          </div>

          {/* Playback Controls */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Shuffle className="w-4 h-4" />
              </button>
              
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipBack className="w-5 h-5" fill="currentColor" />
              </button>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" fill="white" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" fill="white" />
                )}
              </button>
              
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipForward className="w-5 h-5" fill="currentColor" />
              </button>
              
              <button className="text-gray-400 hover:text-white transition-colors">
                <Repeat className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Volume & Queue */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            <button className="text-gray-400 hover:text-white transition-colors">
              <List className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-3 w-32">
              <Volume2 className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white hover:[&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:cursor-pointer"
                style={{
                  background: `linear-gradient(to right, white 0%, white ${volume}%, rgba(255,255,255,0.1) ${volume}%, rgba(255,255,255,0.1) 100%)`
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
