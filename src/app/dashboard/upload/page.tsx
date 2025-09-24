'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Upload, Music, Calendar, Tag, User, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  title: string;
  artist: string;
  releaseDate: string;
  genre: string;
}

interface FormErrors {
  title?: string;
  artist?: string;
  releaseDate?: string;
  genre?: string;
}

const genres = [
  'Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz', 'Classical', 'Country', 
  'R&B', 'Reggae', 'Folk', 'Blues', 'Punk', 'Metal', 'Alternative', 
  'Indie', 'Funk', 'Soul', 'Disco', 'House', 'Techno', 'Dubstep',
  'Punjabi', 'Bollywood', 'Other'
];

export default function UploadTrackPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    title: '',
    artist: '',
    releaseDate: '',
    genre: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Track title is required';
    } else if (formData.title.length < 2) {
      newErrors.title = 'Track title must be at least 2 characters long';
    }

    if (!formData.artist.trim()) {
      newErrors.artist = 'Artist name is required';
    } else if (formData.artist.length < 2) {
      newErrors.artist = 'Artist name must be at least 2 characters long';
    }

    if (!formData.releaseDate) {
      newErrors.releaseDate = 'Release date is required';
    } else {
      const selectedDate = new Date(formData.releaseDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate > today) {
        // Allow future dates for upcoming releases
      } else if (selectedDate < new Date('1900-01-01')) {
        newErrors.releaseDate = 'Please select a valid date';
      }
    }

    if (!formData.genre) {
      newErrors.genre = 'Please select a genre';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/tracks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setSubmitMessage('Track uploaded successfully!');
        
        // Reset form
        setFormData({
          title: '',
          artist: '',
          releaseDate: '',
          genre: ''
        });
        
        // Redirect to dashboard after a short delay
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.error || 'Failed to upload track');
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload New Track</h1>
          <p className="text-gray-600">Add a new track to your music library</p>
        </div>

        {/* Success/Error Messages */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800">{submitMessage}</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-3">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <span className="text-red-800">{submitMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Track Title */}
                <div>
                  <label htmlFor="title" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <Music className="h-4 w-4" />
                    <span>Track Title</span>
                  </label>
                  <input
                    id="title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                      errors.title ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Enter track title"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                  )}
                </div>

                {/* Artist Name */}
                <div>
                  <label htmlFor="artist" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <User className="h-4 w-4" />
                    <span>Artist Name</span>
                  </label>
                  <input
                    id="artist"
                    type="text"
                    value={formData.artist}
                    onChange={(e) => handleInputChange('artist', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                      errors.artist ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Enter artist name"
                  />
                  {errors.artist && (
                    <p className="mt-1 text-sm text-red-600">{errors.artist}</p>
                  )}
                </div>

                {/* Release Date */}
                <div>
                  <label htmlFor="releaseDate" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>Release Date</span>
                  </label>
                  <input
                    id="releaseDate"
                    type="date"
                    value={formData.releaseDate}
                    onChange={(e) => handleInputChange('releaseDate', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                      errors.releaseDate ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {errors.releaseDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.releaseDate}</p>
                  )}
                </div>

                {/* Genre */}
                <div>
                  <label htmlFor="genre" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <Tag className="h-4 w-4" />
                    <span>Genre</span>
                  </label>
                  <select
                    id="genre"
                    value={formData.genre}
                    onChange={(e) => handleInputChange('genre', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
                      errors.genre ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select a genre</option>
                    {genres.map((genre) => (
                      <option key={genre} value={genre}>
                        {genre}
                      </option>
                    ))}
                  </select>
                  {errors.genre && (
                    <p className="mt-1 text-sm text-red-600">{errors.genre}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Upload className="h-5 w-5" />
                    <span>{isSubmitting ? 'Uploading...' : 'Upload Track'}</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => router.push('/dashboard')}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Upload Instructions */}
          <div className="space-y-6">
            <div className="bg-purple-50 rounded-2xl p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-4">Upload Guidelines</h3>
              <ul className="space-y-3 text-sm text-purple-800">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Track title should be descriptive and unique</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Artist name should match your official artist profile</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Select the most appropriate genre for your track</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Release date can be in the future for scheduled releases</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">1</span>
                  <span>Your track will be saved as a draft</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">2</span>
                  <span>You can review and edit track details</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">3</span>
                  <span>Submit for review when ready</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-semibold">4</span>
                  <span>Track goes live after approval</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}