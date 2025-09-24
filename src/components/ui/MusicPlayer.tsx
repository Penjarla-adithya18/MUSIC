'use client';

import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat } from 'lucide-react';
import { useState } from 'react';

interface MusicPlayerProps {
  currentTrack?: {
    id: number;
    title: string;
    artist: string;
    duration?: string;
    image?: string;
  };
}

export default function MusicPlayer({ currentTrack }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(33);
  const [volume, setVolume] = useState(70);

  const defaultTrack = {
    id: 1,
    title: "MooseTape-Burberry",
    artist: "SidhuMooseWala",
    duration: "3:45",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop"
  };

  const track = currentTrack || defaultTrack;

  return (
    <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center">
            <img 
              src={track.image} 
              alt={track.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{track.title}</h3>
            <p className="text-purple-200">{track.artist}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-3">
          <button className="w-8 h-8 flex items-center justify-center text-purple-300 hover:text-white transition-colors">
            <Shuffle className="h-4 w-4" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-purple-300 hover:text-white transition-colors hover:bg-white/10 rounded-full">
            <SkipBack className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white text-purple-900 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-purple-300 hover:text-white transition-colors hover:bg-white/10 rounded-full">
            <SkipForward className="h-5 w-5" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-purple-300 hover:text-white transition-colors">
            <Repeat className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-purple-200 mb-2">
          <span>1:36</span>
          <span>{track.duration}</span>
        </div>
        <div className="w-full bg-purple-800 rounded-full h-1">
          <div 
            className="bg-white rounded-full h-1 transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-3">
        <Volume2 className="h-5 w-5 text-purple-300" />
        <div className="flex-1 bg-purple-800 rounded-full h-1">
          <div 
            className="bg-white rounded-full h-1 transition-all duration-300" 
            style={{ width: `${volume}%` }}
          ></div>
        </div>
        <span className="text-sm text-purple-200 w-8">{volume}</span>
      </div>
    </div>
  );
}