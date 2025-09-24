import { NextRequest, NextResponse } from 'next/server';
import { mockArtists, mockPlaylists, mockTracks } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  try {
    // Get trending tracks (top 3 by plays)
    const trendingTracks = mockTracks
      .filter(track => track.status === 'Published')
      .sort((a, b) => (b.plays || 0) - (a.plays || 0))
      .slice(0, 3);

    // Get recently added tracks
    const recentTracks = mockTracks
      .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
      .slice(0, 5);

    return NextResponse.json({
      success: true,
      data: {
        artists: mockArtists,
        playlists: mockPlaylists,
        trendingTracks,
        recentTracks,
        stats: {
          totalTracks: mockTracks.length,
          publishedTracks: mockTracks.filter(t => t.status === 'Published').length,
          draftTracks: mockTracks.filter(t => t.status === 'Draft').length,
          submittedTracks: mockTracks.filter(t => t.status === 'Submitted').length
        }
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}