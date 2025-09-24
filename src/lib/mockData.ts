export interface Track {
  id: number;
  title: string;
  artist: string;
  releaseDate: string;
  genre: string;
  status: 'Published' | 'Draft' | 'Submitted';
  duration?: string;
  plays?: number;
}

export interface Artist {
  name: string;
  followers: number;
  plays: number;
  image: string;
}

export interface Playlist {
  name: string;
  artist: string;
  image: string;
}

export let mockTracks: Track[] = [
  {
    id: 1,
    title: "Dreamscape",
    artist: "Aria Smith",
    releaseDate: "2024-05-10",
    genre: "Pop",
    status: "Published",
    duration: "3:45",
    plays: 125000
  },
  {
    id: 2,
    title: "Midnight Beats",
    artist: "DJ Raven",
    releaseDate: "2024-06-22",
    genre: "Electronic",
    status: "Draft",
    duration: "4:12",
    plays: 89000
  },
  {
    id: 3,
    title: "Echoes of Tomorrow",
    artist: "Liam Grey",
    releaseDate: "2024-07-01",
    genre: "Rock",
    status: "Submitted",
    duration: "5:23",
    plays: 67000
  },
  {
    id: 4,
    title: "Mehenge Ne Moti",
    artist: "Sidhu Moosewala",
    releaseDate: "2024-08-15",
    genre: "Punjabi",
    status: "Published",
    duration: "3:20",
    plays: 2500000
  },
  {
    id: 5,
    title: "Cheques",
    artist: "Shubh",
    releaseDate: "2024-09-01",
    genre: "Hip Hop",
    status: "Published",
    duration: "3:20",
    plays: 1800000
  },
  {
    id: 6,
    title: "Hussain Ilahi",
    artist: "Arijit Singh",
    releaseDate: "2024-09-10",
    genre: "Bollywood",
    status: "Published",
    duration: "3:20",
    plays: 950000
  }
];

export const mockArtists: Artist[] = [
  {
    name: "Sidhu Moosewala",
    followers: 1300000,
    plays: 45000000,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop&crop=face"
  },
  {
    name: "Arijit Singh",
    followers: 890000,
    plays: 28000000,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=64&h=64&fit=crop&crop=face"
  },
  {
    name: "Shubh",
    followers: 760000,
    plays: 72000000,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
  }
];

export const mockPlaylists: Playlist[] = [
  {
    name: "MooseWale Jatt",
    artist: "Sidhu Moosewala",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=120&h=120&fit=crop"
  },
  {
    name: "Eminem Rap",
    artist: "Eminem",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=120&fit=crop"
  },
  {
    name: "Arijit Singh",
    artist: "Arijit Singh",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=120&h=120&fit=crop"
  },
  {
    name: "AP Dhillon",
    artist: "AP Dhillon",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop"
  }
];

// Helper functions for CRUD operations
export const addTrack = (track: Omit<Track, 'id'>): Track => {
  const newTrack = {
    ...track,
    id: Math.max(...mockTracks.map(t => t.id)) + 1
  };
  mockTracks.push(newTrack);
  return newTrack;
};

export const getTrackById = (id: number): Track | undefined => {
  return mockTracks.find(track => track.id === id);
};

export const updateTrack = (id: number, updates: Partial<Track>): Track | null => {
  const index = mockTracks.findIndex(track => track.id === id);
  if (index === -1) return null;
  
  mockTracks[index] = { ...mockTracks[index], ...updates };
  return mockTracks[index];
};

export const deleteTrack = (id: number): boolean => {
  const index = mockTracks.findIndex(track => track.id === id);
  if (index === -1) return false;
  
  mockTracks.splice(index, 1);
  return true;
};