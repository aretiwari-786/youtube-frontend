import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    getPlaylistById,
    removeVideoFromPlaylist,
} from "../services/playlistService";

function PlaylistDetails() {
    const { playlistId } = useParams();

    const [playlist, setPlaylist] =
        useState(null);

    useEffect(() => {
        fetchPlaylist();
    }, []);

    const fetchPlaylist = async () => {
        try {
            const res =
                await getPlaylistById(
                    playlistId
                );

            setPlaylist(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleRemove = async (
        videoId
    ) => {
        try {
            await removeVideoFromPlaylist(
                videoId,
                playlistId
            );

            alert(
                "Video removed from playlist"
            );

            fetchPlaylist();
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Remove Failed"
            );
        }
    };

    if (!playlist) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold">
                {playlist.name}
            </h1>

            <p className="mb-6">
                {playlist.description}
            </p>

            {playlist.videos.length ===
                0 && (
                <p>
                    No videos in this
                    playlist
                </p>
            )}

            <div className="space-y-4">

                {playlist.videos.map(
                    (video) => (
                        <div
                            key={
                                video._id
                            }
                            className="border p-4 rounded"
                        >
                            <img
                                src={
                                    video.thumbnail
                                }
                                alt={
                                    video.title
                                }
                                className="w-full max-w-sm rounded"
                            />

                            <Link
                                to={`/video/${video._id}`}
                                className="block text-xl font-bold text-blue-600 mt-2"
                            >
                                {
                                    video.title
                                }
                            </Link>

                            <p>
                                {
                                    video.description
                                }
                            </p>

                            <button
                                onClick={() =>
                                    handleRemove(
                                        video._id
                                    )
                                }
                                className="mt-3 bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Remove
                            </button>
                        </div>
                    )
                )}

            </div>

        </div>
    );
}

export default PlaylistDetails;