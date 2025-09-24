'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  Play, 
  MoreHorizontal, 
  Search, 
  Filter,
  Plus,
  Calendar,
  Music,
  User,
  Tag,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { Track } from '@/lib/mockData';

export default function MyMusicPage() {
  const router = useRouter();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [filteredTracks, setFilteredTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [genreFilter, setGenreFilter] = useState<string>('all');

  useEffect(() => {
    fetchTracks();
  }, []);

  useEffect(() => {
    filterTracks();
  }, [tracks, searchQuery, statusFilter, genreFilter]);

  const fetchTracks = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/tracks');
      const data = await response.json();
      
      if (data.success) {
        setTracks(data.data);
      }
    } catch (error) {
      console.error('Error fetching tracks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterTracks = () => {
    let filtered = tracks;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(track =>
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.artist.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(track => track.status.toLowerCase() === statusFilter);
    }

    // Genre filter
    if (genreFilter !== 'all') {
      filtered = filtered.filter(track => track.genre.toLowerCase() === genreFilter.toLowerCase());
    }

    setFilteredTracks(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleViewTrack = (trackId: number) => {
    router.push(`/dashboard/track/${trackId}`);
  };

  const handleDeleteTrack = async (trackId: number, trackTitle: string) => {
    const confirmed = confirm(`Are you sure you want to delete "${trackTitle}"? This action cannot be undone.`);
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/tracks/${trackId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        setTracks(prev => prev.filter(track => track.id !== trackId));
        alert('Track deleted successfully');
      } else {
        alert('Failed to delete track: ' + data.error);
      }
    } catch (error) {
      alert('Network error while deleting track');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Published':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Submitted':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const uniqueGenres = [...new Set(tracks.map(track => track.genre))];

  if (isLoading) {
    return (
      <DashboardLayout onSearch={handleSearch}>
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading tracks...</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout onSearch={handleSearch}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Music</h1>
            <p className="text-gray-600">Manage your uploaded tracks</p>
          </div>
          
          <button
            onClick={() => router.push('/dashboard/upload')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Upload Track</span>
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracks..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="submitted">Submitted</option>
                </select>
              </div>

              <select
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Genres</option>
                {uniqueGenres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{tracks.length}</p>
                <p className="text-gray-600 text-sm">Total Tracks</p>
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
                  {tracks.filter(t => t.status === 'Published').length}
                </p>
                <p className="text-gray-600 text-sm">Published</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Edit className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {tracks.filter(t => t.status === 'Draft').length}
                </p>
                <p className="text-gray-600 text-sm">Drafts</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {tracks.filter(t => t.status === 'Submitted').length}
                </p>
                <p className="text-gray-600 text-sm">Submitted</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tracks Table */}
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Track</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Artist</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Genre</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Release Date</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Plays</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTracks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-gray-500">
                      {tracks.length === 0 ? (
                        <div>
                          <Music className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <p className="text-lg font-medium mb-2">No tracks uploaded yet</p>
                          <p className="mb-4">Upload your first track to get started</p>
                          <button
                            onClick={() => router.push('/dashboard/upload')}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
                          >
                            Upload Track
                          </button>
                        </div>
                      ) : (
                        <p>No tracks match your search criteria</p>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredTracks.map((track) => (
                    <tr key={track.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Music className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{track.title}</p>
                            <p className="text-gray-500 text-sm">{track.duration || 'N/A'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-900">{track.artist}</td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {track.genre}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {new Date(track.releaseDate).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(track.status)}`}>
                          {track.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {track.plays ? track.plays.toLocaleString() : 'N/A'}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewTrack(track.id)}
                            className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                            title="Edit Track"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTrack(track.id, track.title)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete Track"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}