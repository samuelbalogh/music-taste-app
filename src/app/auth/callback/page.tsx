'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AuthCallback() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const handleCallback = async () => {
            try {
                console.log('=== OAuth Callback ===');
                const code = searchParams.get('code');
                console.log('Authorization code received:', code ? 'Yes' : 'No');
                console.log('Code value:', code);

                if (!code) {
                    setError('No authorization code received');
                    return;
                }

                // Get the code verifier from localStorage (as per Spotify docs)
                const codeVerifier = localStorage.getItem('code_verifier');
                const timestamp = localStorage.getItem('code_verifier_timestamp');
                console.log('Code verifier from localStorage:', codeVerifier ? 'Found' : 'Not found');
                console.log('All localStorage keys:', Object.keys(localStorage));
                console.log('Code verifier value:', codeVerifier);
                console.log('Code verifier timestamp:', timestamp);
                console.log('Time since stored:', timestamp ? Date.now() - parseInt(timestamp) + 'ms' : 'N/A');

                if (!codeVerifier) {
                    setError('No code verifier found in localStorage');
                    return;
                }

                console.log('=== Token Exchange Request ===');
                console.log('Sending code:', code);
                console.log('Sending code_verifier:', codeVerifier);

                // Exchange code for tokens via server-side API
                const tokenResponse = await fetch('/api/auth/token', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        code,
                        codeVerifier,
                    }),
                });

                console.log('Token response status:', tokenResponse.status);
                console.log('Token response ok:', tokenResponse.ok);

                if (!tokenResponse.ok) {
                    const errorData = await tokenResponse.json();
                    console.log('Token exchange error data:', errorData);
                    throw new Error(errorData.error || 'Failed to exchange code for tokens');
                }

                const tokens = await tokenResponse.json();
                console.log('Token exchange successful:', tokens);

                // Store tokens in localStorage (or you could use cookies)
                localStorage.setItem('spotify_access_token', tokens.access_token);
                localStorage.setItem('spotify_refresh_token', tokens.refresh_token);
                localStorage.setItem('spotify_token_expires', (Date.now() + tokens.expires_in * 1000).toString());

                // Clean up
                localStorage.removeItem('code_verifier');

                // Redirect to dashboard
                router.push('/dashboard');
            } catch (err) {
                console.error('Token exchange error:', err);
                setError(err instanceof Error ? err.message : 'Failed to exchange code for tokens');
            }
        };

        handleCallback();
    }, [searchParams, router]);

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Authentication Error</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => router.push('/')}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Completing Authentication</h2>
                <p className="text-gray-600">Please wait while we complete your Spotify login...</p>
            </div>
        </div>
    );
}
