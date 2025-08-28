'use client';

import { useEffect } from 'react';
import { generateCodeVerifier, generateCodeChallenge } from '@/lib/spotify';

export default function Home() {
  const handleSpotifyLogin = async () => {
    // Generate PKCE code verifier and challenge
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    console.log('=== OAuth Initiation ===');
    console.log('Generated code verifier:', codeVerifier);
    console.log('Generated code challenge:', codeChallenge);

    // Verify PKCE flow is working correctly
    console.log('=== PKCE Verification ===');
    console.log('Code verifier length:', codeVerifier.length);
    console.log('Code challenge length:', codeChallenge.length);
    console.log('Code verifier contains only allowed chars:', /^[A-Za-z0-9\-._~]+$/.test(codeVerifier));
    console.log('Code challenge is base64url:', /^[A-Za-z0-9\-._~]+$/.test(codeChallenge));

    // Store code verifier in localStorage as per Spotify docs
    if (typeof window !== 'undefined') {
      // Clear any existing code verifier first
      localStorage.removeItem('code_verifier');

      // Store the new code verifier with timestamp
      const timestamp = Date.now();
      localStorage.setItem('code_verifier', codeVerifier);
      localStorage.setItem('code_verifier_timestamp', timestamp.toString());
      console.log('Stored code verifier in localStorage:', codeVerifier.substring(0, 10) + '...');
      console.log('Stored at timestamp:', timestamp);

      // Verify it was stored correctly
      const stored = localStorage.getItem('code_verifier');
      console.log('Verified stored code verifier:', stored === codeVerifier ? 'Match' : 'MISMATCH');
      console.log('Stored value:', stored);
    }

    // Build authorization URL directly
    const clientId = process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_SPOTIFY_REDIRECT_URI;

    console.log('Client ID:', clientId);
    console.log('Redirect URI:', redirectUri);

    const authUrl = new URL('https://accounts.spotify.com/authorize');
    authUrl.searchParams.set('client_id', clientId!);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('redirect_uri', redirectUri!);
    authUrl.searchParams.set('code_challenge_method', 'S256');
    authUrl.searchParams.set('code_challenge', codeChallenge);
    authUrl.searchParams.set('scope', 'user-read-private user-read-email user-top-read user-read-recently-played');

    console.log('Authorization URL:', authUrl.toString());

    // Redirect to Spotify authorization
    window.location.href = authUrl.toString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Music Taste</h1>
          <p className="text-gray-600 mb-8">Discover your Spotify listening patterns</p>

          <button
            onClick={handleSpotifyLogin}
            className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
            Login with Spotify
          </button>

          <p className="text-sm text-gray-500 mt-6">
            Connect your Spotify account to see your music taste
          </p>
        </div>
      </div>
    </div>
  );
}
