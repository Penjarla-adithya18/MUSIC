'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Play, Music, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

interface Album {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  trackCount: number;
  duration: string;
  releaseDate: string;
  genre: string;
  tracks: Array<{
    id: string;
    title: string;
    duration: string;
    trackNumber: number;
  }>;
}

const albumsData: Album[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Aria Smith',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    trackCount: 12,
    duration: '45:23',
    releaseDate: '2024-01-15',
    genre: 'Pop',
    tracks: [
      { id: '1', title: 'Midnight Dreams', duration: '3:45', trackNumber: 1 },
      { id: '2', title: 'Starlight', duration: '4:12', trackNumber: 2 },
      { id: '3', title: 'Echoes', duration: '3:28', trackNumber: 3 },
    ]
  },
  {
    id: '2',
    title: 'Urban Beats',
    artist: 'DJ Raven',
    coverUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    trackCount: 8,
    duration: '32:17',
    releaseDate: '2024-02-20',
    genre: 'Electronic',
    tracks: [
      { id: '4', title: 'City Lights', duration: '4:32', trackNumber: 1 },
      { id: '5', title: 'Neon Pulse', duration: '3:55', trackNumber: 2 },
      { id: '6', title: 'Digital Dreams', duration: '4:18', trackNumber: 3 },
    ]
  },
  {
    id: '3',
    title: 'Soulful Journey',
    artist: 'Liam Grey',
    coverUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    trackCount: 10,
    duration: '38:45',
    releaseDate: '2024-03-10',
    genre: 'Rock',
    tracks: [
      { id: '7', title: 'Thunder Road', duration: '4:25', trackNumber: 1 },
      { id: '8', title: 'Broken Wings', duration: '3:33', trackNumber: 2 },
      { id: '9', title: 'Fire Storm', duration: '4:47', trackNumber: 3 },
    ]
  },
  {
    id: '4',
    title: 'Bollywood Hits',
    artist: 'Various Artists',
    coverUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    trackCount: 15,
    duration: '58:32',
    releaseDate: '2024-01-01',
    genre: 'Bollywood',
    tracks: [
      { id: '10', title: 'Dil Se', duration: '4:15', trackNumber: 1 },
      { id: '11', title: 'Tere Naam', duration: '3:52', trackNumber: 2 },
      { id: '12', title: 'Kabhi Khushi', duration: '4:28', trackNumber: 3 },
    ]
  },
  {
    id: '5',
    title: 'Punjabi Pride',
    artist: 'Sidhu Moosewala',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
    trackCount: 11,
    duration: '41:18',
    releaseDate: '2023-12-15',
    genre: 'Punjabi',
    tracks: [
      { id: '13', title: 'Legend', duration: '3:45', trackNumber: 1 },
      { id: '14', title: 'The Last Ride', duration: '4:22', trackNumber: 2 },
      { id: '15', title: 'Moosetape', duration: '3:58', trackNumber: 3 },
    ]
  },
  {
    id: '6',
    title: 'Jazz Nights',
    artist: 'Miles Davis Tribute',
    coverUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=300&h=300&fit=crop',
    trackCount: 9,
    duration: '52:14',
    releaseDate: '2024-02-14',
    genre: 'Jazz',
    tracks: [
      { id: '16', title: 'Blue in Green', duration: '5:37', trackNumber: 1 },
      { id: '17', title: 'So What', duration: '6:21', trackNumber: 2 },
      { id: '18', title: 'Kind of Blue', duration: '4:58', trackNumber: 3 },
    ]
  }
];

export default function AlbumsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredAlbums, setFilteredAlbums] = useState(albumsData);
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  const genres = ['all', ...Array.from(new Set(albumsData.map(album => album.genre)))];

  useEffect(() => {
    let filtered = albumsData;

    if (selectedGenre !== 'all') {
      filtered = filtered.filter(album => album.genre === selectedGenre);
    }

    if (searchQuery) {
      filtered = filtered.filter(album =>
        album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        album.artist.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredAlbums(filtered);
  }, [searchQuery, selectedGenre]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Albums</h1>
          <p className="text-gray-600">Browse and discover amazing albums</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{albumsData.length}</p>
                <p className="text-gray-600 text-sm">Total Albums</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Play className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {albumsData.reduce((sum, album) => sum + album.trackCount, 0)}
                </p>
                <p className="text-gray-600 text-sm">Total Tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.floor(albumsData.reduce((sum, album) => {
                    const [minutes, seconds] = album.duration.split(':').map(Number);
                    return sum + minutes + (seconds / 60);
                  }, 0) / 60)}h
                </p>
                <p className="text-gray-600 text-sm">Total Duration</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{genres.length - 1}</p>
                <p className="text-gray-600 text-sm">Genres</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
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
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAlbums.map((album) => (
            <div
              key={album.id}
              className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-shadow group cursor-pointer"
            >
              {/* Album Cover */}
              <div className="relative mb-4">
                <div className="w-full aspect-square bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center text-white text-6xl font-bold">
                  {album.title.charAt(0)}
                </div>
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-8 h-8 text-gray-900 ml-1" />
                  </div>
                </button>
              </div>

              {/* Album Info */}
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
                    {new Date(album.releaseDate).getFullYear()}
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex space-x-2">
                  <Link
                    href={`/dashboard/track/${album.tracks[0]?.id || '1'}`}
                    className="flex-1 bg-purple-600 text-white text-center py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                  >
                    Play Album
                  </Link>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAlbums.length === 0 && (
          <div className="text-center py-12">
            <Music className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No albums found</h3>
            <p className="text-gray-500">Try adjusting your search or filter options</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}