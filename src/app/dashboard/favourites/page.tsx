'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Play, Heart, Music, Clock, Calendar, Trash2, Download } from 'lucide-react';
import Link from 'next/link';

interface FavoriteTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  genre: string;
  addedDate: string;
  plays: number;
  isPlaying?: boolean;
}

interface FavoriteAlbum {
  id: string;
  title: string;
  artist: string;
  trackCount: number;
  duration: string;
  genre: string;
  addedDate: string;
}

interface FavoriteArtist {
  id: string;
  name: string;
  genre: string;
  followers: number;
  addedDate: string;
}

const favoriteTracks: FavoriteTrack[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Aria Smith',
    album: 'Midnight Dreams',
    duration: '3:45',
    genre: 'Pop',
    addedDate: '2024-01-15',
    plays: 2500000
  },
  {
    id: '4',
    title: 'City Lights',
    artist: 'DJ Raven',
    album: 'Urban Beats',
    duration: '4:32',
    genre: 'Electronic',
    addedDate: '2024-01-20',
    plays: 1500000
  },
  {
    id: '7',
    title: 'Thunder Road',
    artist: 'Liam Grey',
    album: 'Soulful Journey',
    duration: '4:25',
    genre: 'Rock',
    addedDate: '2024-01-25',
    plays: 2200000
  },
  {
    id: '13',
    title: 'Legend',
    artist: 'Sidhu Moosewala',
    album: 'Punjabi Pride',
    duration: '3:45',
    genre: 'Punjabi',
    addedDate: '2024-02-01',
    plays: 5500000
  },
  {
    id: '10',
    title: 'Dil Se',
    artist: 'Arijit Singh',
    album: 'Bollywood Hits',
    duration: '4:15',
    genre: 'Bollywood',
    addedDate: '2024-02-05',
    plays: 8500000
  },
  {
    id: '16',
    title: 'Blue in Green',
    artist: 'Miles Davis Tribute',
    album: 'Jazz Nights',
    duration: '5:37',
    genre: 'Jazz',
    addedDate: '2024-02-10',
    plays: 520000
  }
];

const favoriteAlbums: FavoriteAlbum[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Aria Smith',
    trackCount: 12,
    duration: '45:23',
    genre: 'Pop',
    addedDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'Urban Beats',
    artist: 'DJ Raven',
    trackCount: 8,
    duration: '32:17',
    genre: 'Electronic',
    addedDate: '2024-01-20'
  },
  {
    id: '4',
    title: 'Punjabi Pride',
    artist: 'Sidhu Moosewala',
    trackCount: 11,
    duration: '41:18',
    genre: 'Punjabi',
    addedDate: '2024-02-01'
  }
];

const favoriteArtists: FavoriteArtist[] = [
  {
    id: '1',
    name: 'Aria Smith',
    genre: 'Pop',
    followers: 125000,
    addedDate: '2024-01-15'
  },
  {
    id: '4',
    name: 'Sidhu Moosewala',
    genre: 'Punjabi',
    followers: 245000,
    addedDate: '2024-02-01'
  },
  {
    id: '2',
    name: 'DJ Raven',
    genre: 'Electronic',
    followers: 89000,
    addedDate: '2024-01-20'
  }
];

export default function FavouritesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'tracks' | 'albums' | 'artists'>('tracks');
  const [filteredTracks, setFilteredTracks] = useState(favoriteTracks);
  const [filteredAlbums, setFilteredAlbums] = useState(favoriteAlbums);
  const [filteredArtists, setFilteredArtists] = useState(favoriteArtists);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  useEffect(() => {
    if (searchQuery) {
      setFilteredTracks(
        favoriteTracks.filter(track =>
          track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.album.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      setFilteredAlbums(
        favoriteAlbums.filter(album =>
          album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          album.artist.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      setFilteredArtists(
        favoriteArtists.filter(artist =>
          artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          artist.genre.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredTracks(favoriteTracks);
      setFilteredAlbums(favoriteAlbums);
      setFilteredArtists(favoriteArtists);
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

  const handlePlay = (trackId: string) => {
    setCurrentlyPlaying(currentlyPlaying === trackId ? null : trackId);
  };

  const handleRemoveFavorite = (id: string, type: 'track' | 'album' | 'artist') => {
    // In a real app, this would make an API call
    console.log(`Removing ${type} with id ${id} from favorites`);
  };

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Favourites</h1>
          <p className="text-gray-600">Your favorite tracks, albums, and artists</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Heart className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{favoriteTracks.length}</p>
                <p className="text-gray-600 text-sm">Favorite Tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{favoriteAlbums.length}</p>
                <p className="text-gray-600 text-sm">Favorite Albums</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{favoriteArtists.length}</p>
                <p className="text-gray-600 text-sm">Favorite Artists</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            {(['tracks', 'albums', 'artists'] as const).map((tab) => (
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
        </div>

        {/* Content */}
        {activeTab === 'tracks' && (
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Favorite Tracks</h2>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Play All
                  </button>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="divide-y divide-gray-100">
              {filteredTracks.map((track, index) => (
                <div key={track.id} className="p-4 hover:bg-gray-50 transition-colors group">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 w-8">
                      <span className="text-gray-400 text-sm group-hover:hidden">
                        {index + 1}
                      </span>
                      <button
                        onClick={() => handlePlay(track.id)}
                        className="hidden group-hover:block"
                      >
                        <Play className="w-4 h-4 text-gray-600 hover:text-purple-600" />
                      </button>
                    </div>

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

                    <div className="hidden md:block w-48">
                      <p className="text-gray-600 text-sm truncate">{track.album}</p>
                    </div>

                    <div className="hidden sm:block w-20">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                        {track.genre}
                      </span>
                    </div>

                    <div className="hidden md:block w-24">
                      <p className="text-gray-500 text-sm">
                        {new Date(track.addedDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className="text-gray-400 text-sm w-12 text-right">{track.duration}</span>
                      <button
                        onClick={() => handleRemoveFavorite(track.id, 'track')}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className="w-5 h-5 text-red-500 fill-current" />
                      </button>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'albums' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAlbums.map((album) => (
              <div key={album.id} className="bg-white rounded-2xl p-6 shadow-sm border group hover:shadow-lg transition-shadow">
                <div className="relative mb-4">
                  <div className="w-full aspect-square bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center text-white text-4xl font-bold">
                    {album.title.charAt(0)}
                  </div>
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-4 h-4 text-red-500 fill-current" />
                  </button>
                  <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-8 h-8 text-gray-900 ml-1" />
                    </div>
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-gray-900 text-lg leading-tight line-clamp-2">
                    {album.title}
                  </h3>
                  <p className="text-gray-600">{album.artist}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{album.trackCount} tracks</span>
                    <span>{album.duration}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                      {album.genre}
                    </span>
                    <span className="text-gray-500">
                      Added {new Date(album.addedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex space-x-2">
                  <button className="flex-1 bg-purple-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Play Album
                  </button>
                  <button
                    onClick={() => handleRemoveFavorite(album.id, 'album')}
                    className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'artists' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtists.map((artist) => (
              <div key={artist.id} className="bg-white rounded-2xl p-6 shadow-sm border group hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {artist.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg leading-tight truncate">
                      {artist.name}
                    </h3>
                    <p className="text-purple-600 font-medium">{artist.genre}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveFavorite(artist.id, 'artist')}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="w-5 h-5 text-red-500 fill-current" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Followers</span>
                    <span className="font-medium text-gray-900">{formatNumber(artist.followers)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Added</span>
                    <span className="text-gray-500">
                      {new Date(artist.addedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex space-x-2">
                  <button className="flex-1 bg-purple-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    View Artist
                  </button>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    Follow
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === 'tracks' && filteredTracks.length === 0) ||
          (activeTab === 'albums' && filteredAlbums.length === 0) ||
          (activeTab === 'artists' && filteredArtists.length === 0)) && (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites found</h3>
            <p className="text-gray-500">Try adjusting your search query or start adding some favorites!</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}