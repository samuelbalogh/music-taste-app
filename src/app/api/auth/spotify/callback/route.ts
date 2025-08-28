import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForTokens } from '@/lib/spotify';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const code = searchParams.get('code');
        const error = searchParams.get('error');

        if (error) {
            console.error('Spotify OAuth error:', error);
            return NextResponse.redirect(new URL('/?error=auth_failed', request.url));
        }

        if (!code) {
            return NextResponse.redirect(new URL('/?error=no_code', request.url));
        }

        // For now, we'll redirect to a client-side page that will handle the token exchange
        // This follows the Spotify PKCE flow more closely
        return NextResponse.redirect(new URL(`/auth/callback?code=${code}`, request.url));
    } catch (error) {
        console.error('Error handling Spotify OAuth callback:', error);
        return NextResponse.redirect(new URL('/?error=token_exchange_failed', request.url));
    }
}
