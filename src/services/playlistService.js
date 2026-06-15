import api from "../api/axios";

export const createPlaylist = async (
    data
) => {
    const response = await api.post(
        "/playlists",
        data
    );

    return response.data;
};

export const getUserPlaylists =
    async (userId) => {
        const response =
            await api.get(
                `/playlists/user/${userId}`
            );

        return response.data;
};
export const addVideoToPlaylist = async (
    videoId,
    playlistId
) => {
    const response =
        await api.patch(
            `/playlists/add/${videoId}/${playlistId}`
        );

    return response.data;
};
export const getPlaylistById = async (
    playlistId
) => {
    const response = await api.get(
        `/playlists/${playlistId}`
    );

    return response.data;
};

export const removeVideoFromPlaylist =
    async (
        videoId,
        playlistId
    ) => {
        const response =
            await api.patch(
                `/playlists/remove/${videoId}/${playlistId}`
            );

        return response.data;
    };