import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from "chart.js";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Bar } from "react-chartjs-2";
import {
    deleteVideo,
    getChannelStats,
    getChannelVideos,
} from "../services/dashboardService";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const statsRes =
                await getChannelStats();

            const videosRes =
                await getChannelVideos();

            setStats(statsRes.data);
            setVideos(videosRes.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (videoId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this video?"
        );

        if (!confirmDelete) return;

        try {
            await deleteVideo(videoId);

            alert(
                "Video deleted successfully"
            );

            fetchDashboardData();
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    if (!stats) {
        return (
            <h1 className="p-5">
                Loading Dashboard...
            </h1>
        );
    }
    const chartData = {
    labels: [
        "Videos",
        "Subscribers",
        "Views",
        "Likes",
    ],
    datasets: [
        {
            label: "Channel Stats",
            data: [
                stats.totalVideos,
                stats.totalSubscribers,
                stats.totalViews,
                stats.totalLikes,
            ],
        },
    ],
};

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                <div className="border p-4 rounded shadow">
                    <h2 className="font-bold">
                        Total Videos
                    </h2>

                    <p className="text-2xl">
                        {stats.totalVideos}
                    </p>
                </div>

                <div className="border p-4 rounded shadow">
                    <h2 className="font-bold">
                        Subscribers
                    </h2>

                    <p className="text-2xl">
                        {stats.totalSubscribers}
                    </p>
                </div>

                <div className="border p-4 rounded shadow">
                    <h2 className="font-bold">
                        Total Views
                    </h2>

                    <p className="text-2xl">
                        {stats.totalViews}
                    </p>
                </div>

                <div className="border p-4 rounded shadow">
                    <h2 className="font-bold">
                        Total Likes
                    </h2>

                    <p className="text-2xl">
                        {stats.totalLikes}
                    </p>
                </div>

            </div>
            <div className="mt-8 mb-8 border p-5 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">
                    Analytics
                </h2>

                <Bar data={chartData} />
            </div>

            <h2 className="text-2xl font-bold mb-4">
                My Videos
            </h2>

            <div className="space-y-4">

                {videos.length === 0 && (
                    <p>No videos uploaded yet.</p>
                )}

                {videos.map((video) => (
                    <div
                        key={video._id}
                        className="border p-4 rounded shadow"
                    >
                        <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full max-w-sm rounded"
                        />

                        <h3 className="font-bold text-lg mt-2">
                            {video.title}
                        </h3>

                        <p>
                            {video.description}
                        </p>

                        <p className="mt-2">
                            Views: {video.views}
                        </p>

                        <p>
                            Published:{" "}
                            {video.isPublished
                                ? "Yes"
                                : "No"}
                        </p>

                        <div className="mt-3 flex gap-2">

                            <Link
                                to="/edit-video"
                                state={{ video }}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Edit Video
                            </Link>

                            <button
                                onClick={() =>
                                    handleDelete(
                                        video._id
                                    )
                                }
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Delete Video
                            </button>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default Dashboard;