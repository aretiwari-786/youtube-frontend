import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    addComment,
    getVideoComments,
} from "../services/commentService";
import {
    toggleVideoLike,
} from "../services/likeService";
import {
    toggleSubscription,
} from "../services/subscriptionService";

import {
    addVideoToPlaylist,
    getUserPlaylists,
} from "../services/playlistService";
import { getAllVideos, getVideoById } from "../services/videoService";

function Video() {
    const { videoId } = useParams();

    const [video, setVideo] = useState(null);
    const [comments, setComments] = useState([]);
    const [recommendedVideos,setRecommendedVideos] = useState([]);
    const [content, setContent] = useState("");
    const [playlists, setPlaylists] = useState([]);

    useEffect(() => {
    fetchVideo();
    fetchComments();
    fetchPlaylists();
    fetchRecommendedVideos();
}, [videoId]);

    const fetchVideo = async () => {
        try {
            const res =
                await getVideoById(videoId);

            setVideo(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchComments = async () => {
        try {
            const res =
                await getVideoComments(videoId);

            setComments(
                res.data.docs || []
            );
        } catch (error) {
            console.log(error);
        }
    };
    const fetchRecommendedVideos =
    async () => {
        try {
            const res =
                await getAllVideos();

            const filteredVideos =
                res.data.videos.filter(
                    (v) =>
                        v._id !== videoId
                );

            setRecommendedVideos(
                filteredVideos
            );
        } catch (error) {
            console.log(error);
        }
    };
    const fetchPlaylists = async () => {
    try {
        const user = JSON.parse(
            localStorage.getItem("user")
        );

        const res =
            await getUserPlaylists(
                user._id
            );

        setPlaylists(
            res.data || []
        );
    } catch (error) {
        console.log(error);
    }
};

    const handleComment = async (e) => {
        e.preventDefault();

        try {
            await addComment(
                videoId,
                content
            );

            setContent("");

            fetchComments();

            alert("Comment Added");
        } catch (error) {
            console.log(error);
        }
    };

    const handleSubscribe = async () => {
        try {
            const channelId =
                video.owner._id;

            const res =
                await toggleSubscription(
                    channelId
                );

            alert(
                res.message ||
                "Subscription Updated"
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Subscription Failed"
            );
        }
    };

    const handleLike = async () => {
        try {
            const res =
                await toggleVideoLike(
                    videoId
                );

            alert(
                res.message ||
                "Like Updated"
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Like Failed"
            );
        }
    };
    const handleAddToPlaylist =
    async (playlistId) => {
        try {
            const res =
                await addVideoToPlaylist(
                    videoId,
                    playlistId
                );

            alert(
                res.message ||
                "Video added to playlist"
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                "Failed to add video"
            );
        }
    };

    if (!video) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="p-6">

            <video
                src={video.videoFile}
                controls
                style={{
                    width: "100%",
                    maxHeight: "600px",
                }}
            />

            <h1 className="text-3xl font-bold mt-4">
                {video.title}
            </h1>

            <div className="flex items-center gap-4 mt-4">

                <div>
                    <Link
                        to={`/channel/${video.owner?.username}`}
                        className="font-bold text-blue-600"
                        >
                        {video.owner?.username}
                    </Link>

                    <p className="text-sm text-gray-500">
                        {
                            video.owner
                                ?.fullName
                        }
                    </p>
                </div>

                <button
                    onClick={
                        handleSubscribe
                    }
                    className="bg-red-600 text-white px-4 py-2 rounded"
                >
                    Subscribe
                </button>

                <button
                    onClick={handleLike}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    👍 Like
                </button>

            </div>
            <div className="mt-4">

    <h3 className="font-bold mb-2">
        Add To Playlist
    </h3>

    <div className="flex gap-2 flex-wrap">

        {playlists.length === 0 && (
            <p>No playlists found</p>
        )}

        {playlists.map(
            (playlist) => (
                <button
                    key={playlist._id}
                    onClick={() =>
                        handleAddToPlaylist(
                            playlist._id
                        )
                    }
                    className="bg-green-600 text-white px-3 py-2 rounded"
                >
                    {playlist.name}
                </button>
            )
        )}

    </div>

</div>

            <p className="mt-3">
                {video.views} views
            </p>

            <p className="mt-4">
                {video.description}
            </p>

            <div className="mt-8">

                <h2 className="text-2xl font-bold mb-4">
                    Comments
                </h2>

                <form
                    onSubmit={
                        handleComment
                    }
                    className="flex gap-2 mb-6"
                >
                    <input
                        type="text"
                        placeholder="Write a comment..."
                        value={content}
                        onChange={(e) =>
                            setContent(
                                e.target.value
                            )
                        }
                        className="border p-2 flex-1"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-black text-white px-4"
                    >
                        Post
                    </button>
                </form>

                <div className="space-y-4">

                    {comments.length ===
                        0 && (
                        <p>
                            No comments
                            yet
                        </p>
                    )}

                    {comments.map(
                        (comment) => (
                            <div
                                key={
                                    comment._id
                                }
                                className="border p-3 rounded"
                            >
                                <p className="font-bold">
                                    {
                                        comment
                                            .owner
                                            ?.username
                                    }
                                </p>

                                <p>
                                    {
                                        comment.content
                                    }
                                </p>
                            </div>
                        )
                    )}

                </div>

            </div>
            <div className="mt-10">

    <h2 className="text-2xl font-bold mb-4">
        Recommended Videos
    </h2>

    <div className="space-y-4">

        {recommendedVideos.map(
            (video) => (
                <Link
                    key={video._id}
                    to={`/video/${video._id}`}
                    className="block border p-3 rounded"
                >
                    <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full max-w-sm rounded"
                    />

                    <h3 className="font-bold mt-2">
                        {video.title}
                    </h3>

                    <p>
                        {video.views} views
                    </p>
                </Link>
            )
        )}

    </div>

</div>

        </div>
    );
}

export default Video;