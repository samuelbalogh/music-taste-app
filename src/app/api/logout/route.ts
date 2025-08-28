import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const response = NextResponse.json({ success: true });

        response.cookies.delete('spotify_access_token');
        response.cookies.delete('spotify_refresh_token');

        return response;
    } catch (error) {
        console.error('Error during logout:', error);
        return NextResponse.json(
            { error: 'Failed to logout' },
            { status: 500 }
        );
    }
}
