'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProfileCard from '@/components/ProfileCard';
import TopTracksGrid from '@/components/TopTracksGrid';
import TopArtistsList from '@/components/TopArtistsList';
import RecentActivityFeed from '@/components/RecentActivityFeed';
import LoadingSpinner from '@/components/LoadingSpinner';

interface SpotifyProfile {
    id: string;
    display_name: string;
    email: string;
    images: Array<{ url: string; height: number; width: number }>;
    followers: { total: number };
    external_urls: { spotify: string };
}

interface SpotifyTrack {
    id: string;
    name: string;
    artists: Array<{ id: string; name: string }>;
    album: {
        id: string;
        name: string;
        images: Array<{ url: string; height: number; width: number }>;
    };
    external_urls: { spotify: string };
}

interface SpotifyArtist {
    id: string;
    name: string;
    images: Array<{ url: string; height: number; width: number }>;
    followers: { total: number };
    external_urls: { spotify: string };
}

export default function Dashboard() {
    const router = useRouter();
    const [profile, setProfile] = useState<SpotifyProfile | null>(null);
    const [topTracks, setTopTracks] = useState<SpotifyTrack[]>([]);
    const [topArtists, setTopArtists] = useState<SpotifyArtist[]>([]);
    const [recentActivity, setRecentActivity] = useState<Array<{ track: SpotifyTrack; played_at: string }>>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            setLoading(true);
            setError(null);

            // Get access token from localStorage
            const accessToken = localStorage.getItem('spotify_access_token');

            if (!accessToken) {
                router.push('/');
                return;
            }

            const headers = {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            };

            const [profileRes, tracksRes, artistsRes, recentRes] = await Promise.all([
                fetch('/api/profile', { headers }),
                fetch('/api/top-tracks', { headers }),
                fetch('/api/top-artists', { headers }),
                fetch('/api/recent', { headers })
            ]);

            if (profileRes.status === 401) {
                localStorage.removeItem('spotify_access_token');
                localStorage.removeItem('spotify_refresh_token');
                router.push('/');
                return;
            }

            if (!profileRes.ok || !tracksRes.ok || !artistsRes.ok || !recentRes.ok) {
                throw new Error('Failed to fetch user data');
            }

            const [profileData, tracksData, artistsData, recentData] = await Promise.all([
                profileRes.json(),
                tracksRes.json(),
                artistsRes.json(),
                recentRes.json()
            ]);

            setProfile(profileData);
            setTopTracks(tracksData.items || []);
            setTopArtists(artistsData.items || []);
            setRecentActivity(recentData.items || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        // Clear localStorage
        localStorage.removeItem('spotify_access_token');
        localStorage.removeItem('spotify_refresh_token');
        localStorage.removeItem('spotify_token_expires');
        localStorage.removeItem('code_verifier');

        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Error</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => router.push('/')}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <h1 className="text-2xl font-bold text-gray-900">Music Taste</h1>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {profile && <ProfileCard profile={profile} />}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                    <TopTracksGrid tracks={topTracks} />
                    <TopArtistsList artists={topArtists} />
                </div>

                <div className="mt-8">
                    <RecentActivityFeed activity={recentActivity} />
                </div>
            </main>
        </div>
    );
}
