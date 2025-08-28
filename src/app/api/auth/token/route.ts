import { NextRequest, NextResponse } from 'next/server';

const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

export async function POST(request: NextRequest) {
    try {
        console.log('=== Server Token Exchange ===');
        const { code, codeVerifier } = await request.json();
        console.log('Received code:', code ? 'Yes' : 'No');
        console.log('Received code_verifier:', codeVerifier ? 'Yes' : 'No');
        console.log('Code verifier value:', codeVerifier);

        if (!code || !codeVerifier) {
            console.log('Missing code or code verifier');
            return NextResponse.json(
                { error: 'Missing code or code verifier' },
                { status: 400 }
            );
        }

        console.log('Environment variables:');
        console.log('SPOTIFY_CLIENT_ID:', process.env.SPOTIFY_CLIENT_ID ? 'Set' : 'Not set');
        console.log('SPOTIFY_CLIENT_SECRET:', process.env.SPOTIFY_CLIENT_SECRET ? 'Set' : 'Not set');
        console.log('SPOTIFY_REDIRECT_URI:', process.env.SPOTIFY_REDIRECT_URI);

        const requestBody = new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: process.env.SPOTIFY_REDIRECT_URI!,
            code_verifier: codeVerifier,
        });

        console.log('Request body to Spotify:', requestBody.toString());

        const response = await fetch(SPOTIFY_TOKEN_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                Authorization: `Basic ${btoa(
                    `${process.env.SPOTIFY_CLIENT_ID!}:${process.env.SPOTIFY_CLIENT_SECRET!}`
                )}`,
            },
            body: requestBody,
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error('Spotify token exchange error:', response.status, errorData);
            return NextResponse.json(
                { error: 'Failed to exchange code for tokens' },
                { status: response.status }
            );
        }

        const tokens = await response.json();
        return NextResponse.json(tokens);
    } catch (error) {
        console.error('Token exchange error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
