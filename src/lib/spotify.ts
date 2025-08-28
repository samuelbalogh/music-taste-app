import CryptoJS from 'crypto-js';

const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

export interface SpotifyTokens {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    token_type: string;
}

export function generateCodeVerifier(): string {
    const array = new Uint8Array(32);
    if (typeof window !== 'undefined') {
        crypto.getRandomValues(array);
    } else {
        // Fallback for server-side
        for (let i = 0; i < array.length; i++) {
            array[i] = Math.floor(Math.random() * 256);
        }
    }
    return btoa(String.fromCharCode(...array))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}

export async function generateCodeChallenge(codeVerifier: string): Promise<string> {
    if (typeof window !== 'undefined') {
        // Use Web Crypto API for client-side
        const encoder = new TextEncoder();
        const data = encoder.encode(codeVerifier);
        const digest = await crypto.subtle.digest('SHA-256', data);
        return btoa(String.fromCharCode(...new Uint8Array(digest)))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    } else {
        // Fallback for server-side
        const hash = CryptoJS.SHA256(codeVerifier);
        const hashArray = hash.words;
        const hashBytes = new Uint8Array(hashArray.length * 4);
        for (let i = 0; i < hashArray.length; i++) {
            const word = hashArray[i];
            hashBytes[i * 4] = (word >>> 24) & 0xff;
            hashBytes[i * 4 + 1] = (word >>> 16) & 0xff;
            hashBytes[i * 4 + 2] = (word >>> 8) & 0xff;
            hashBytes[i * 4 + 3] = word & 0xff;
        }
        return btoa(String.fromCharCode(...hashBytes))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    }
}

export function buildAuthUrl(codeChallenge: string): string {
    const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID || process.env.SPOTIFY_CLIENT_ID!;
    const redirectUri = process.env.NEXT_PUBLIC_SPOTIFY_REDIRECT_URI || process.env.SPOTIFY_REDIRECT_URI!;

    const params = new URLSearchParams({
        client_id: clientId,
        response_type: 'code',
        redirect_uri: redirectUri,
        code_challenge_method: 'S256',
        code_challenge: codeChallenge,
        scope: 'user-read-private user-read-email user-top-read user-read-recently-played',
    });

    return `${SPOTIFY_AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForTokens(
    code: string,
    codeVerifier: string
): Promise<SpotifyTokens> {
    const response = await fetch(SPOTIFY_TOKEN_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${btoa(
                `${process.env.SPOTIFY_CLIENT_ID!}:${process.env.SPOTIFY_CLIENT_SECRET!}`
            )}`,
        },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: process.env.SPOTIFY_REDIRECT_URI!,
            code_verifier: codeVerifier,
        }),
    });

    if (!response.ok) {
        throw new Error('Failed to exchange code for tokens');
    }

    return response.json();
}

export async function refreshAccessToken(refreshToken: string): Promise<SpotifyTokens> {
    const response = await fetch(SPOTIFY_TOKEN_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${btoa(
                `${process.env.SPOTIFY_CLIENT_ID!}:${process.env.SPOTIFY_CLIENT_SECRET!}`
            )}`,
        },
        body: new URLSearchParams({
            grant_type: 'refresh_token',
            refresh_token: refreshToken,
        }),
    });

    if (!response.ok) {
        throw new Error('Failed to refresh access token');
    }

    return response.json();
}
