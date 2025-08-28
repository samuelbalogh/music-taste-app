import { NextRequest, NextResponse } from 'next/server';
import { createSpotifyAPI } from '@/lib/spotify-api';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const accessToken = authHeader?.replace('Bearer ', '');

        if (!accessToken) {
            return NextResponse.json(
                { error: 'No access token found' },
                { status: 401 }
            );
        }

        const spotifyAPI = createSpotifyAPI(accessToken);
        const topTracks = await spotifyAPI.getTopTracks(10);

        return NextResponse.json(topTracks);
    } catch (error) {
        console.error('Error fetching top tracks:', error);
        return NextResponse.json(
            { error: 'Failed to fetch top tracks' },
            { status: 500 }
        );
    }
}
