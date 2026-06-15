import api from "../api/axios";

export const getChannelStats = async () => {
    const response = await api.get(
        "/dashboard/stats"
    );

    return response.data;
};

export const getChannelVideos = async () => {
    const response = await api.get(
        "/dashboard/videos"
    );

    return response.data;
};
export const deleteVideo = async (videoId) => {
    const response = await api.delete(
        `/videos/${videoId}`
    );

    return response.data;
};