interface SpotifyArtist {
    id: string;
    name: string;
    images: Array<{ url: string; height: number; width: number }>;
    followers: { total: number };
    external_urls: { spotify: string };
}

interface TopArtistsListProps {
    artists: SpotifyArtist[];
}

export default function TopArtistsList({ artists }: TopArtistsListProps) {
    if (artists.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Artists</h3>
                <p className="text-gray-500">No artists found</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Artists</h3>
            <div className="space-y-3">
                {artists.map((artist, index) => (
                    <div key={artist.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <div className="flex-shrink-0 w-12 h-12">
                            <img
                                src={artist.images[0]?.url || '/default-artist.png'}
                                alt={artist.name}
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{artist.name}</p>
                            <p className="text-sm text-gray-500">
                                {artist.followers.total.toLocaleString()} followers
                            </p>
                        </div>
                        <div className="flex-shrink-0">
                            <span className="text-xs text-gray-400 font-medium">#{index + 1}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
