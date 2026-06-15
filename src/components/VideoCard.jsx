import { Link } from "react-router-dom";

function VideoCard({ video }) {
    return (
        <Link
            to={`/video/${video._id}`}
            className="block"
        >
            <div className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">

                <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-52 object-cover"
                />

                <div className="p-4">

                    <h2 className="font-bold text-lg line-clamp-2">
                        {video.title}
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        {video.owner?.username ||
                            "Unknown Creator"}
                    </p>

                    <div className="flex justify-between items-center mt-3 text-sm text-gray-500">

                        <span>
                            👁 {video.views} views
                        </span>

                        <span>
                            {new Date(
                                video.createdAt
                            ).toLocaleDateString()}
                        </span>

                    </div>

                </div>

            </div>
        </Link>
    );
}

export default VideoCard;