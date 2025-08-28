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

interface RecentActivityFeedProps {
    activity: Array<{ track: SpotifyTrack; played_at: string }>;
}

export default function RecentActivityFeed({ activity }: RecentActivityFeedProps) {
    if (activity.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <p className="text-gray-500">No recent activity found</p>
            </div>
        );
    }

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        if (diffInHours < 48) return 'Yesterday';
        return date.toLocaleDateString();
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
                {activity.map((item, index) => (
                    <div key={`${item.track.id}-${index}`} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <div className="flex-shrink-0 w-12 h-12">
                            <img
                                src={item.track.album.images[0]?.url || '/default-album.png'}
                                alt={item.track.album.name}
                                className="w-full h-full object-cover rounded"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{item.track.name}</p>
                            <p className="text-sm text-gray-500 truncate">
                                {item.track.artists.map(artist => artist.name).join(', ')}
                            </p>
                        </div>
                        <div className="flex-shrink-0">
                            <span className="text-xs text-gray-400">{formatTime(item.played_at)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
