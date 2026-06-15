import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { searchVideos } from "../services/videoService";

function Search() {
    const { query } = useParams();

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchVideos();
    }, [query]);

    const fetchVideos = async () => {
        try {
            const res =
                await searchVideos(query);

            setVideos(
                res.data.videos || []
            );
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Search Results for "{query}"
            </h1>

            {videos.length === 0 && (
                <p>No videos found</p>
            )}

            <div className="space-y-4">

                {videos.map((video) => (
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
                            {video.description}
                        </p>

                        <p className="mt-2">
                            {video.views} views
                        </p>
                    </Link>
                ))}

            </div>

        </div>
    );
}

export default Search;