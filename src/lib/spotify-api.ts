export interface SpotifyProfile {
    id: string;
    display_name: string;
    email: string;
    images: Array<{ url: string; height: number; width: number }>;
    followers: { total: number };
    external_urls: { spotify: string };
}

export interface SpotifyTrack {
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

export interface SpotifyArtist {
    id: string;
    name: string;
    images: Array<{ url: string; height: number; width: number }>;
    followers: { total: number };
    external_urls: { spotify: string };
}

class SpotifyAPI {
    private accessToken: string;

    constructor(accessToken: string) {
        this.accessToken = accessToken;
    }

    private async makeRequest<T>(endpoint: string): Promise<T> {
        const response = await fetch(`https://api.spotify.com/v1${endpoint}`, {
            headers: {
                Authorization: `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Spotify API error: ${response.status} ${response.statusText}`);
        }

        return response.json();
    }

    async getProfile(): Promise<SpotifyProfile> {
        return this.makeRequest<SpotifyProfile>('/me');
    }

    async getTopTracks(limit: number = 10): Promise<{ items: SpotifyTrack[] }> {
        return this.makeRequest<{ items: SpotifyTrack[] }>(`/me/top/tracks?limit=${limit}`);
    }

    async getTopArtists(limit: number = 5): Promise<{ items: SpotifyArtist[] }> {
        return this.makeRequest<{ items: SpotifyArtist[] }>(`/me/top/artists?limit=${limit}`);
    }

    async getRecentlyPlayed(limit: number = 5): Promise<{ items: Array<{ track: SpotifyTrack; played_at: string }> }> {
        return this.makeRequest<{ items: Array<{ track: SpotifyTrack; played_at: string }> }>(`/me/player/recently-played?limit=${limit}`);
    }
}

export function createSpotifyAPI(accessToken: string): SpotifyAPI {
    return new SpotifyAPI(accessToken);
}
