'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Play, TrendingUp, Music, Users, Clock, Calendar, Eye, Heart } from 'lucide-react';
import Link from 'next/link';

interface PopularTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  genre: string;
  plays: number;
  growth: number; // percentage growth
  rank: number;
  previousRank: number;
  isNew?: boolean;
}

interface TrendingArtist {
  id: string;
  name: string;
  genre: string;
  monthlyListeners: number;
  growth: number;
  rank: number;
}

const popularTracks: PopularTrack[] = [
  {
    id: '10',
    title: 'Dil Se',
    artist: 'Arijit Singh',
    album: 'Bollywood Hits',
    duration: '4:15',
    genre: 'Bollywood',
    plays: 8500000,
    growth: 15.2,
    rank: 1,
    previousRank: 2
  },
  {
    id: '13',
    title: 'Legend',
    artist: 'Sidhu Moosewala',
    album: 'Punjabi Pride',
    duration: '3:45',
    genre: 'Punjabi',
    plays: 5500000,
    growth: 8.7,
    rank: 2,
    previousRank: 1
  },
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Aria Smith',
    album: 'Midnight Dreams',
    duration: '3:45',
    genre: 'Pop',
    plays: 2500000,
    growth: 22.3,
    rank: 3,
    previousRank: 5
  },
  {
    id: '7',
    title: 'Thunder Road',
    artist: 'Liam Grey',
    album: 'Soulful Journey',
    duration: '4:25',
    genre: 'Rock',
    plays: 2200000,
    growth: -3.1,
    rank: 4,
    previousRank: 3
  },
  {
    id: '4',
    title: 'City Lights',
    artist: 'DJ Raven',
    album: 'Urban Beats',
    duration: '4:32',
    genre: 'Electronic',
    plays: 1500000,
    growth: 31.8,
    rank: 5,
    previousRank: 8,
    isNew: false
  },
  {
    id: '11',
    title: 'Tere Naam',
    artist: 'Arijit Singh',
    album: 'Bollywood Hits',
    duration: '3:52',
    genre: 'Bollywood',
    plays: 7200000,
    growth: 12.4,
    rank: 6,
    previousRank: 4
  },
  {
    id: '14',
    title: 'The Last Ride',
    artist: 'Sidhu Moosewala',
    album: 'Punjabi Pride',
    duration: '4:22',
    genre: 'Punjabi',
    plays: 4200000,
    growth: 18.9,
    rank: 7,
    previousRank: 9
  },
  {
    id: '16',
    title: 'Blue in Green',
    artist: 'Miles Davis Tribute',
    album: 'Jazz Nights',
    duration: '5:37',
    genre: 'Jazz',
    plays: 520000,
    growth: 45.2,
    rank: 8,
    previousRank: 15,
    isNew: true
  },
  {
    id: '8',
    title: 'Broken Wings',
    artist: 'Liam Grey',
    album: 'Soulful Journey',
    duration: '3:33',
    genre: 'Rock',
    plays: 1650000,
    growth: 6.3,
    rank: 9,
    previousRank: 7
  },
  {
    id: '5',
    title: 'Neon Pulse',
    artist: 'DJ Raven',
    album: 'Urban Beats',
    duration: '3:55',
    genre: 'Electronic',
    plays: 980000,
    growth: 28.1,
    rank: 10,
    previousRank: 13
  }
];

const trendingArtists: TrendingArtist[] = [
  {
    id: '5',
    name: 'Arijit Singh',
    genre: 'Bollywood',
    monthlyListeners: 250000,
    growth: 13.8,
    rank: 1
  },
  {
    id: '4',
    name: 'Sidhu Moosewala',
    genre: 'Punjabi',
    monthlyListeners: 180000,
    growth: 19.2,
    rank: 2
  },
  {
    id: '1',
    name: 'Aria Smith',
    genre: 'Pop',
    monthlyListeners: 85000,
    growth: 25.4,
    rank: 3
  },
  {
    id: '3',
    name: 'Liam Grey',
    genre: 'Rock',
    monthlyListeners: 95000,
    growth: 8.1,
    rank: 4
  },
  {
    id: '2',
    name: 'DJ Raven',
    genre: 'Electronic',
    monthlyListeners: 62000,
    growth: 32.7,
    rank: 5
  }
];

export default function PopularPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'tracks' | 'artists'>('tracks');
  const [filteredTracks, setFilteredTracks] = useState(popularTracks);
  const [filteredArtists, setFilteredArtists] = useState(trendingArtists);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');

  useEffect(() => {
    if (searchQuery) {
      setFilteredTracks(
        popularTracks.filter(track =>
          track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.album.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      setFilteredArtists(
        trendingArtists.filter(artist =>
          artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          artist.genre.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredTracks(popularTracks);
      setFilteredArtists(trendingArtists);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getRankChange = (current: number, previous: number) => {
    if (current < previous) return 'up';
    if (current > previous) return 'down';
    return 'same';
  };

  const getRankChangeIcon = (current: number, previous: number) => {
    const change = getRankChange(current, previous);
    if (change === 'up') return '↗';
    if (change === 'down') return '↘';
    return '→';
  };

  const getRankChangeColor = (current: number, previous: number) => {
    const change = getRankChange(current, previous);
    if (change === 'up') return 'text-green-500';
    if (change === 'down') return 'text-red-500';
    return 'text-gray-400';
  };

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Popular</h1>
          <p className="text-gray-600">Trending tracks and artists</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{popularTracks.length}</p>
                <p className="text-gray-600 text-sm">Trending Tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{trendingArtists.length}</p>
                <p className="text-gray-600 text-sm">Trending Artists</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Eye className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(popularTracks.reduce((sum, track) => sum + track.plays, 0))}
                </p>
                <p className="text-gray-600 text-sm">Total Plays</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  +{(popularTracks.reduce((sum, track) => sum + track.growth, 0) / popularTracks.length).toFixed(1)}%
                </p>
                <p className="text-gray-600 text-sm">Avg Growth</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            {(['tracks', 'artists'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Time Range */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Time Range:</span>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as 'week' | 'month' | 'all')}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'tracks' && (
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Top Tracks</h2>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Play Top 10
                  </button>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    Create Playlist
                  </button>
                </div>
              </div>
            </div>
            
            <div className="divide-y divide-gray-100">
              {filteredTracks.map((track) => (
                <div key={track.id} className="p-4 hover:bg-gray-50 transition-colors group">
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className="flex items-center space-x-2 w-16">
                      <span className="text-2xl font-bold text-gray-900 w-8 text-center">
                        {track.rank}
                      </span>
                      <div className="flex flex-col items-center">
                        <span className={`text-xs ${getRankChangeColor(track.rank, track.previousRank)}`}>
                          {getRankChangeIcon(track.rank, track.previousRank)}
                        </span>
                        {track.isNew && (
                          <span className="text-xs bg-green-100 text-green-700 px-1 rounded">NEW</span>
                        )}
                      </div>
                    </div>

                    {/* Play Button */}
                    <button className="w-10 h-10 bg-gray-100 hover:bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Play className="w-4 h-4 ml-0.5" />
                    </button>

                    {/* Track Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {track.title.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 truncate">{track.title}</h3>
                          <p className="text-gray-600 text-sm truncate">{track.artist}</p>
                        </div>
                      </div>
                    </div>

                    {/* Album */}
                    <div className="hidden md:block w-48">
                      <p className="text-gray-600 text-sm truncate">{track.album}</p>
                    </div>

                    {/* Genre */}
                    <div className="hidden sm:block w-20">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        {track.genre}
                      </span>
                    </div>

                    {/* Plays */}
                    <div className="hidden lg:block w-24 text-right">
                      <p className="font-medium text-gray-900">{formatNumber(track.plays)}</p>
                      <p className="text-gray-500 text-xs">plays</p>
                    </div>

                    {/* Growth */}
                    <div className="hidden md:block w-20 text-right">
                      <p className={`font-medium ${track.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {track.growth >= 0 ? '+' : ''}{track.growth.toFixed(1)}%
                      </p>
                      <p className="text-gray-500 text-xs">growth</p>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-400 text-sm w-12 text-right">{track.duration}</span>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'artists' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtists.map((artist) => (
              <div key={artist.id} className="bg-white rounded-2xl p-6 shadow-sm border group hover:shadow-lg transition-shadow">
                {/* Artist Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {artist.name.charAt(0)}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                      #{artist.rank}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight truncate">
                      {artist.name}
                    </h3>
                    <p className="text-purple-600 font-medium">{artist.genre}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Monthly Listeners</span>
                    <span className="font-bold text-gray-900">{formatNumber(artist.monthlyListeners)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Growth</span>
                    <span className={`font-bold ${artist.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {artist.growth >= 0 ? '+' : ''}{artist.growth.toFixed(1)}%
                    </span>
                  </div>

                  {/* Growth Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${artist.growth >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min(Math.abs(artist.growth), 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link
                    href={`/dashboard/artist`}
                    className="flex-1 bg-purple-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                  >
                    View Artist
                  </Link>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>

                {/* Trending Badge */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-center">
                    <div className="flex items-center space-x-1 text-orange-600 text-sm font-medium">
                      <TrendingUp className="w-4 h-4" />
                      <span>Trending Artist</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === 'tracks' && filteredTracks.length === 0) ||
          (activeTab === 'artists' && filteredArtists.length === 0)) && (
          <div className="text-center py-12">
            <TrendingUp className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No popular content found</h3>
            <p className="text-gray-500">Try adjusting your search query</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}