'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Music, Play, Users } from 'lucide-react';

interface GenreData {
  name: string;
  trackCount: number;
  popularArtists: string[];
  color: string;
}

const genresData: GenreData[] = [
  {
    name: 'Pop',
    trackCount: 156,
    popularArtists: ['Aria Smith', 'Taylor Swift', 'Ed Sheeran'],
    color: 'bg-gradient-to-br from-pink-400 to-pink-600'
  },
  {
    name: 'Hip Hop',
    trackCount: 89,
    popularArtists: ['Drake', 'Kendrick Lamar', 'J. Cole'],
    color: 'bg-gradient-to-br from-orange-400 to-red-600'
  },
  {
    name: 'Electronic',
    trackCount: 124,
    popularArtists: ['DJ Raven', 'Calvin Harris', 'Skrillex'],
    color: 'bg-gradient-to-br from-cyan-400 to-blue-600'
  },
  {
    name: 'Rock',
    trackCount: 78,
    popularArtists: ['Liam Grey', 'Imagine Dragons', 'Foo Fighters'],
    color: 'bg-gradient-to-br from-red-400 to-red-700'
  },
  {
    name: 'Punjabi',
    trackCount: 45,
    popularArtists: ['Sidhu Moosewala', 'Diljit Dosanjh', 'Karan Aujla'],
    color: 'bg-gradient-to-br from-yellow-400 to-orange-600'
  },
  {
    name: 'Bollywood',
    trackCount: 67,
    popularArtists: ['Arijit Singh', 'Shreya Ghoshal', 'A.R. Rahman'],
    color: 'bg-gradient-to-br from-green-400 to-emerald-600'
  },
  {
    name: 'Jazz',
    trackCount: 34,
    popularArtists: ['Miles Davis', 'John Coltrane', 'Ella Fitzgerald'],
    color: 'bg-gradient-to-br from-purple-400 to-indigo-600'
  },
  {
    name: 'Classical',
    trackCount: 28,
    popularArtists: ['Mozart', 'Beethoven', 'Bach'],
    color: 'bg-gradient-to-br from-gray-400 to-gray-700'
  }
];

export default function GenresPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredGenres, setFilteredGenres] = useState(genresData);

  useEffect(() => {
    if (searchQuery) {
      setFilteredGenres(
        genresData.filter(genre =>
          genre.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          genre.popularArtists.some(artist =>
            artist.toLowerCase().includes(searchQuery.toLowerCase())
          )
        )
      );
    } else {
      setFilteredGenres(genresData);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Genres</h1>
          <p className="text-gray-600 dark:text-gray-400">Explore music by genre</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{genresData.length}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Total Genres</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-lg flex items-center justify-center">
                <Play className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {genresData.reduce((sum, genre) => sum + genre.trackCount, 0)}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Total Tracks</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {[...new Set(genresData.flatMap(g => g.popularArtists))].length}
                </p>
                <p className="text-gray-600 text-sm">Artists</p>
              </div>
            </div>
          </div>
        </div>

        {/* Genres Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGenres.map((genre, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className={`h-32 ${genre.color} relative flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                <div className="relative z-10 text-center">
                  <Music className="h-8 w-8 text-white mx-auto mb-2" />
                  <h3 className="text-xl font-bold text-white">{genre.name}</h3>
                </div>
                <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-gray-900 ml-1" />
                  </div>
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-gray-900">{genre.trackCount}</span>
                  <span className="text-gray-500 text-sm">tracks</span>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Popular Artists:</p>
                  <div className="space-y-1">
                    {genre.popularArtists.slice(0, 3).map((artist, i) => (
                      <p key={i} className="text-xs text-gray-500">{artist}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGenres.length === 0 && (
          <div className="text-center py-12">
            <Music className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No genres found</h3>
            <p className="text-gray-500">Try adjusting your search query</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}