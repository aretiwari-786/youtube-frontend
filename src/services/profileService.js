import api from "../api/axios";

export const getCurrentUser =
    async () => {
        const response =
            await api.get(
                "/users/current-user"
            );

        return response.data;
    };

export const updateAccount =
    async (data) => {
        const response =
            await api.patch(
                "/users/update-account",
                data
            );

        return response.data;
    };
    export const updateAvatar =
    async (formData) => {
        const response =
            await api.patch(
                "/users/avatar",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

        return response.data;
    };

export const updateCoverImage =
    async (formData) => {
        const response =
            await api.patch(
                "/users/cover-image",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

        return response.data;
    };