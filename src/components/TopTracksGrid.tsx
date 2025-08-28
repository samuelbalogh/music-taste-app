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

interface TopTracksGridProps {
    tracks: SpotifyTrack[];
}

export default function TopTracksGrid({ tracks }: TopTracksGridProps) {
    if (tracks.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Tracks</h3>
                <p className="text-gray-500">No tracks found</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Tracks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tracks.map((track, index) => (
                    <div key={track.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <div className="flex-shrink-0 w-12 h-12">
                            <img
                                src={track.album.images[0]?.url || '/default-album.png'}
                                alt={track.album.name}
                                className="w-full h-full object-cover rounded"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{track.name}</p>
                            <p className="text-sm text-gray-500 truncate">
                                {track.artists.map(artist => artist.name).join(', ')}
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
