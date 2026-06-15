import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getWatchHistory } from "../services/historyService";

function History() {
    const [videos, setVideos] =
        useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res =
                await getWatchHistory();

            setVideos(
                res.data || []
            );
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Watch History
            </h1>

            {videos.length === 0 && (
                <p>
                    No watch history yet
                </p>
            )}

            <div className="space-y-4">

                {videos.map(
                    (video) => (
                        <Link
                            key={video._id}
                            to={`/video/${video._id}`}
                            className="block border p-4 rounded"
                        >
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="w-full max-w-sm rounded"
                            />

                            <h2 className="text-xl font-bold mt-2">
                                {video.title}
                            </h2>

                            <p>
                                {
                                    video.description
                                }
                            </p>

                            <p className="mt-2 text-gray-500">
                                By{" "}
                                {
                                    video.owner
                                        ?.username
                                }
                            </p>

                        </Link>
                    )
                )}

            </div>

        </div>
    );
}

export default History;