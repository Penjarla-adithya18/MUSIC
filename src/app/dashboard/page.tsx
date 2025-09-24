'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MusicPlayer from '@/components/ui/MusicPlayer';
import { Play, MoreHorizontal } from 'lucide-react';
import { Track, Artist, Playlist } from '@/lib/mockData';

interface DashboardData {
  artists: Artist[];
  playlists: Playlist[];
  trendingTracks: Track[];
  recentTracks: Track[];
  stats: {
    totalTracks: number;
    publishedTracks: number;
    draftTracks: number;
    submittedTracks: number;
  };
}

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      const data = await response.json();
      if (data.success) {
        setDashboardData(data.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  if (isLoading) {
    return (
      <DashboardLayout onSearch={handleSearch}>
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500 dark:text-gray-400">Loading...</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6 space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="mb-4">
              <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                New Top Hits
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Listen to<br />
              trending songs<br />
              all the time
            </h1>
            <p className="text-purple-100 mb-6 max-w-md">
              With Musicall, you can get premium music for free anywhere and at any time
            </p>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Explore Now
            </button>
          </div>
          
          {/* Hero Image */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
            <div className="w-64 h-64 bg-purple-500/20 rounded-full flex items-center justify-center">
              <div className="w-48 h-48 bg-purple-400/30 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                  <Play className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="xl:col-span-2 space-y-8">
            {/* Playlists */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Playlist</h2>
                <button className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-medium">
                  See More
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {dashboardData?.playlists.map((playlist, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="relative mb-4">
                      <div className="w-full h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                        <img 
                          src={playlist.image} 
                          alt={playlist.name}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                      <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 bg-white dark:bg-gray-100 rounded-full flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 text-purple-600 ml-1" />
                        </div>
                      </button>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-1">{playlist.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs">{playlist.artist}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Trending</h2>
                <button className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-medium">
                  See More
                </button>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                {dashboardData?.trendingTracks.slice(0, 3).map((track, index) => (
                  <div key={track.id} className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700 group transition-colors">
                    <div className="flex items-center space-x-4 flex-1">
                      <span className="text-lg font-semibold text-gray-400 dark:text-gray-500 w-8">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{track.title}</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">{track.artist}</p>
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm">
                        {track.duration || '3:20'}
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2">
                        <Play className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </button>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2">
                        <MoreHorizontal className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Top Artists */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Top Artist</h2>
                <button className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-medium text-sm">
                  See More
                </button>
              </div>
              <div className="space-y-4">
                {dashboardData?.artists.map((artist, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                      <img 
                        src={artist.image} 
                        alt={artist.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{artist.name}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">
                        {artist.followers.toLocaleString()} Followers • {(artist.plays / 1000000).toFixed(1)}M Plays
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Music Player */}
            <MusicPlayer currentTrack={{
              id: 1,
              title: "MooseTape-Burberry",
              artist: "SidhuMooseWala",
              duration: "3:45",
              image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop"
            }} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}