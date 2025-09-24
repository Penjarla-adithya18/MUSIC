'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { 
  Play, 
  Pause, 
  Heart, 
  Share2, 
  Download, 
  Calendar, 
  Music, 
  User, 
  Tag,
  BarChart3,
  ArrowLeft,
  Edit,
  Trash2
} from 'lucide-react';
import { Track } from '@/lib/mockData';

export default function TrackDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const trackId = params.id as string;
  
  const [track, setTrack] = useState<Track | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (trackId) {
      fetchTrackDetails();
    }
  }, [trackId]);

  const fetchTrackDetails = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/tracks/${trackId}`);
      const data = await response.json();
      
      if (data.success) {
        setTrack(data.data);
      } else {
        setError(data.error || 'Track not found');
      }
    } catch (error) {
      setError('Failed to fetch track details');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: track?.title,
        text: `Check out "${track?.title}" by ${track?.artist}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleDelete = async () => {
    if (!track) return;
    
    const confirmed = confirm(`Are you sure you want to delete "${track.title}"? This action cannot be undone.`);
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/tracks/${track.id}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Track deleted successfully');
        router.push('/dashboard');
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
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Submitted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading track details...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !track) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">🎵</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Track Not Found</h2>
            <p className="text-gray-600 mb-6">{error || 'The requested track could not be found.'}</p>
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto p-6">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Track Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 text-white">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(track.status)}`}>
                      {track.status}
                    </span>
                  </div>
                  <h1 className="text-4xl font-bold mb-2">{track.title}</h1>
                  <p className="text-purple-100 text-xl mb-4">by {track.artist}</p>
                  <div className="flex items-center space-x-6 text-purple-200">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(track.releaseDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4" />
                      <span>{track.genre}</span>
                    </div>
                    {track.duration && (
                      <div className="flex items-center space-x-2">
                        <Music className="h-4 w-4" />
                        <span>{track.duration}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Album Art Placeholder */}
                <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center ml-8">
                  <Music className="h-16 w-16 text-white/50" />
                </div>
              </div>

              {/* Play Controls */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePlayPause}
                  className="w-14 h-14 bg-white text-purple-600 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
                </button>
                
                <button
                  onClick={handleLike}
                  className={`p-3 rounded-full transition-colors ${
                    isLiked ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <Heart className="h-6 w-6" fill={isLiked ? 'currentColor' : 'none'} />
                </button>
                
                <button
                  onClick={handleShare}
                  className="p-3 bg-white/20 text-white hover:bg-white/30 rounded-full transition-colors"
                >
                  <Share2 className="h-6 w-6" />
                </button>
                
                <button className="p-3 bg-white/20 text-white hover:bg-white/30 rounded-full transition-colors">
                  <Download className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Track Analytics */}
            {track.plays && (
              <div className="bg-white rounded-2xl shadow-sm border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Analytics</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {track.plays.toLocaleString()}
                    </div>
                    <div className="text-gray-600">Total Plays</div>
                  </div>
                  
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {Math.floor(Math.random() * 50) + 10}
                    </div>
                    <div className="text-gray-600">Likes</div>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {Math.floor(Math.random() * 20) + 5}
                    </div>
                    <div className="text-gray-600">Shares</div>
                  </div>
                </div>
              </div>
            )}

            {/* Track Information */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Track Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Title</label>
                    <p className="text-gray-900 font-medium">{track.title}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">Artist</label>
                    <p className="text-gray-900 font-medium">{track.artist}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">Genre</label>
                    <p className="text-gray-900 font-medium">{track.genre}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Release Date</label>
                    <p className="text-gray-900 font-medium">
                      {new Date(track.releaseDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <p className="text-gray-900 font-medium">{track.status}</p>
                  </div>
                  
                  {track.duration && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Duration</label>
                      <p className="text-gray-900 font-medium">{track.duration}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 px-4 py-3 text-left bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors">
                  <Edit className="h-5 w-5" />
                  <span>Edit Track</span>
                </button>
                
                <button 
                  onClick={handleDelete}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-left bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                  <span>Delete Track</span>
                </button>
              </div>
            </div>

            {/* Similar Tracks */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Similar Tracks</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Music className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">Sample Track {i}</p>
                      <p className="text-gray-500 text-xs">Sample Artist</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}