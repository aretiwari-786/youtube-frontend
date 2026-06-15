import api from "../api/axios";

export const getWatchHistory =
    async () => {
        const response =
            await api.get(
                "/users/history"
            );

        return response.data;
    };