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
        const profile = await spotifyAPI.getProfile();

        return NextResponse.json(profile);
    } catch (error) {
        console.error('Error fetching profile:', error);
        return NextResponse.json(
            { error: 'Failed to fetch profile' },
            { status: 500 }
        );
    }
}
