import api from "../api/axios";

export const getAllVideos = async () => {
    const response = await api.get("/videos");

    return response.data;
};
export const getVideoById = async (videoId) => {
    const response = await api.get(`/videos/${videoId}`);

    return response.data;
};
export const updateVideo = async (
    videoId,
    formData
) => {
    const response = await api.patch(
        `/videos/${videoId}`,
        formData
    );

    return response.data;
};
export const searchVideos = async (query) => {
    const response = await api.get(
        `/videos?query=${query}`
    );

    return response.data;
};