import api from "../api/axios";

export const getChannelProfile = async (
    username
) => {
    const response = await api.get(
        `/users/c/${username}`
    );

    return response.data;
};