import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import { getAllVideos } from "../services/videoService";

function Home() {
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
    try {
        const res = await getAllVideos();

        console.log("VIDEOS:", res);

        setVideos(res.data.videos || []);
    } catch (error) {
        console.log(error);
    }
};

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">
                Recommended Videos
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {videos.map((video) => (
                    <VideoCard
                        key={video._id}
                        video={video}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;