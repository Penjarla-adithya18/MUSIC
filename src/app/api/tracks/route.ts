import { NextRequest, NextResponse } from 'next/server';
import { mockTracks, addTrack, Track } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const genre = searchParams.get('genre');
    const status = searchParams.get('status');

    let filteredTracks = mockTracks;

    // Apply filters
    if (search) {
      filteredTracks = filteredTracks.filter(track =>
        track.title.toLowerCase().includes(search.toLowerCase()) ||
        track.artist.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (genre) {
      filteredTracks = filteredTracks.filter(track =>
        track.genre.toLowerCase() === genre.toLowerCase()
      );
    }

    if (status) {
      filteredTracks = filteredTracks.filter(track =>
        track.status.toLowerCase() === status.toLowerCase()
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredTracks,
      total: filteredTracks.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tracks' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const { title, artist, releaseDate, genre } = body;
    
    if (!title || !artist || !releaseDate || !genre) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newTrack = addTrack({
      title,
      artist,
      releaseDate,
      genre,
      status: 'Draft',
      duration: '0:00',
      plays: 0
    });

    return NextResponse.json({
      success: true,
      data: newTrack,
      message: 'Track created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create track' },
      { status: 500 }
    );
  }
}