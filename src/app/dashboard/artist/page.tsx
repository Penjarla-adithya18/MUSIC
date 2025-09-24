'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Play, Music, Users, Calendar, MapPin, ExternalLink, Heart } from 'lucide-react';
import Link from 'next/link';

interface Artist {
  id: string;
  name: string;
  genre: string;
  followers: number;
  monthlyListeners: number;
  totalTracks: number;
  joinDate: string;
  location: string;
  bio: string;
  avatarUrl: string;
  isVerified: boolean;
  topTracks: Array<{
    id: string;
    title: string;
    plays: number;
    duration: string;
  }>;
  albums: number;
  totalPlays: number;
}

const artistsData: Artist[] = [
  {
    id: '1',
    name: 'Aria Smith',
    genre: 'Pop',
    followers: 125000,
    monthlyListeners: 85000,
    totalTracks: 24,
    joinDate: '2022-03-15',
    location: 'Los Angeles, USA',
    bio: 'Multi-platinum pop artist known for her soulful voice and catchy melodies. Winner of multiple music awards.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616c96ede6e?w=200&h=200&fit=crop&crop=face',
    isVerified: true,
    topTracks: [
      { id: '1', title: 'Midnight Dreams', plays: 2500000, duration: '3:45' },
      { id: '2', title: 'Starlight', plays: 1800000, duration: '4:12' },
      { id: '3', title: 'Echoes', plays: 1200000, duration: '3:28' }
    ],
    albums: 3,
    totalPlays: 8500000
  },
  {
    id: '2',
    name: 'DJ Raven',
    genre: 'Electronic',
    followers: 89000,
    monthlyListeners: 62000,
    totalTracks: 18,
    joinDate: '2021-08-22',
    location: 'Berlin, Germany',
    bio: 'Electronic music producer and DJ, creating innovative beats that blend traditional and modern sounds.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    isVerified: true,
    topTracks: [
      { id: '4', title: 'City Lights', plays: 1500000, duration: '4:32' },
      { id: '5', title: 'Neon Pulse', plays: 980000, duration: '3:55' },
      { id: '6', title: 'Digital Dreams', plays: 750000, duration: '4:18' }
    ],
    albums: 2,
    totalPlays: 4200000
  },
  {
    id: '3',
    name: 'Liam Grey',
    genre: 'Rock',
    followers: 156000,
    monthlyListeners: 95000,
    totalTracks: 32,
    joinDate: '2020-11-10',
    location: 'Nashville, USA',
    bio: 'Rock musician with a passion for storytelling through powerful lyrics and guitar-driven melodies.',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    isVerified: true,
    topTracks: [
      { id: '7', title: 'Thunder Road', plays: 2200000, duration: '4:25' },
      { id: '8', title: 'Broken Wings', plays: 1650000, duration: '3:33' },
      { id: '9', title: 'Fire Storm', plays: 1100000, duration: '4:47' }
    ],
    albums: 4,
    totalPlays: 7800000
  },
  {
    id: '4',
    name: 'Sidhu Moosewala',
    genre: 'Punjabi',
    followers: 245000,
    monthlyListeners: 180000,
    totalTracks: 45,
    joinDate: '2019-05-20',
    location: 'Punjab, India',
    bio: 'Legendary Punjabi rapper and singer, known for his powerful lyrics and cultural impact.',
    avatarUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&crop=face',
    isVerified: true,
    topTracks: [
      { id: '13', title: 'Legend', plays: 5500000, duration: '3:45' },
      { id: '14', title: 'The Last Ride', plays: 4200000, duration: '4:22' },
      { id: '15', title: 'Moosetape', plays: 3800000, duration: '3:58' }
    ],
    albums: 6,
    totalPlays: 25000000
  },
  {
    id: '5',
    name: 'Arijit Singh',
    genre: 'Bollywood',
    followers: 320000,
    monthlyListeners: 250000,
    totalTracks: 89,
    joinDate: '2018-12-05',
    location: 'Mumbai, India',
    bio: 'Renowned playback singer and music director, voice behind countless Bollywood hits.',
    avatarUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=200&h=200&fit=crop&crop=face',
    isVerified: true,
    topTracks: [
      { id: '10', title: 'Dil Se', plays: 8500000, duration: '4:15' },
      { id: '11', title: 'Tere Naam', plays: 7200000, duration: '3:52' },
      { id: '12', title: 'Kabhi Khushi', plays: 6800000, duration: '4:28' }
    ],
    albums: 12,
    totalPlays: 45000000
  },
  {
    id: '6',
    name: 'Miles Davis Tribute',
    genre: 'Jazz',
    followers: 45000,
    monthlyListeners: 32000,
    totalTracks: 28,
    joinDate: '2023-01-15',
    location: 'New York, USA',
    bio: 'Jazz ensemble dedicated to preserving and reimagining the timeless works of Miles Davis.',
    avatarUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=200&h=200&fit=crop&crop=face',
    isVerified: false,
    topTracks: [
      { id: '16', title: 'Blue in Green', plays: 520000, duration: '5:37' },
      { id: '17', title: 'So What', plays: 480000, duration: '6:21' },
      { id: '18', title: 'Kind of Blue', plays: 350000, duration: '4:58' }
    ],
    albums: 3,
    totalPlays: 1800000
  }
];

export default function ArtistPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredArtists, setFilteredArtists] = useState(artistsData);
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('followers');

  const genres = ['all', ...Array.from(new Set(artistsData.map(artist => artist.genre)))];

  useEffect(() => {
    let filtered = artistsData;

    if (selectedGenre !== 'all') {
      filtered = filtered.filter(artist => artist.genre === selectedGenre);
    }

    if (searchQuery) {
      filtered = filtered.filter(artist =>
        artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort artists
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'followers':
          return b.followers - a.followers;
        case 'listeners':
          return b.monthlyListeners - a.monthlyListeners;
        case 'tracks':
          return b.totalTracks - a.totalTracks;
        case 'plays':
          return b.totalPlays - a.totalPlays;
        default:
          return b.followers - a.followers;
      }
    });

    setFilteredArtists(filtered);
  }, [searchQuery, selectedGenre, sortBy]);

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

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Artists</h1>
          <p className="text-gray-600">Discover and manage talented artists</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{artistsData.length}</p>
                <p className="text-gray-600 text-sm">Total Artists</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(artistsData.reduce((sum, artist) => sum + artist.followers, 0))}
                </p>
                <p className="text-gray-600 text-sm">Total Followers</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {artistsData.reduce((sum, artist) => sum + artist.totalTracks, 0)}
                </p>
                <p className="text-gray-600 text-sm">Total Tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Play className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(artistsData.reduce((sum, artist) => sum + artist.totalPlays, 0))}
                </p>
                <p className="text-gray-600 text-sm">Total Plays</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedGenre === genre
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {genre === 'all' ? 'All Genres' : genre}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="followers">Followers</option>
              <option value="listeners">Monthly Listeners</option>
              <option value="tracks">Total Tracks</option>
              <option value="plays">Total Plays</option>
            </select>
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtists.map((artist) => (
            <div
              key={artist.id}
              className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-shadow group"
            >
              {/* Artist Header */}
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {artist.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight truncate">
                      {artist.name}
                    </h3>
                    {artist.isVerified && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-purple-600 font-medium">{artist.genre}</p>
                  <div className="flex items-center text-gray-500 text-sm mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span className="truncate">{artist.location}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(artist.followers)}</p>
                  <p className="text-gray-600 text-sm">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(artist.monthlyListeners)}</p>
                  <p className="text-gray-600 text-sm">Monthly</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{artist.totalTracks}</p>
                  <p className="text-gray-600 text-sm">Tracks</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{artist.albums}</p>
                  <p className="text-gray-600 text-sm">Albums</p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-600 text-sm line-clamp-3 mb-6">{artist.bio}</p>

              {/* Top Tracks */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Top Tracks</h4>
                <div className="space-y-2">
                  {artist.topTracks.slice(0, 3).map((track, index) => (
                    <div key={track.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <span className="text-gray-400 text-sm w-4">{index + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 text-sm truncate">{track.title}</p>
                          <p className="text-gray-500 text-xs">{formatNumber(track.plays)} plays</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-400 text-xs">{track.duration}</span>
                        <Link
                          href={`/dashboard/track/${track.id}`}
                          className="w-8 h-8 bg-gray-100 hover:bg-purple-100 rounded-full flex items-center justify-center transition-colors group"
                        >
                          <Play className="w-3 h-3 text-gray-600 group-hover:text-purple-600" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                  Follow
                </button>
                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>

              {/* Member Since */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-gray-500 text-xs">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Member since {new Date(artist.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredArtists.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No artists found</h3>
            <p className="text-gray-500">Try adjusting your search or filter options</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}