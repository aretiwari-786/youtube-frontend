import { useEffect, useState } from "react";
import {
    getCurrentUser,
    updateAccount,
    updateAvatar,
    updateCoverImage,
} from "../services/profileService";

function Profile() {
    const [user, setUser] =
        useState(null);

    const [fullName, setFullName] =
        useState("");

    const [email, setEmail] =
        useState("");

    const [avatarFile,
    setAvatarFile] =
    useState(null);

    const [coverFile,
    setCoverFile] =
    useState(null);

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const res =
                await getCurrentUser();

            setUser(res.data);

            setFullName(
                res.data.fullName
            );

            setEmail(
                res.data.email
            );
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdate =
        async (e) => {
            e.preventDefault();

            try {
                const res =
                    await updateAccount({
                        fullName,
                        email,
                    });

                alert(
                    res.message ||
                    "Profile Updated"
                );

                fetchUser();
            } catch (error) {
                console.log(error);

                alert(
                    error.response?.data
                        ?.message ||
                    "Update Failed"
                );
            }
        };
        const handleAvatarUpload =
    async () => {
        if (!avatarFile) return;

        try {
            const formData =
                new FormData();

            formData.append(
                "avatar",
                avatarFile
            );

            await updateAvatar(
                formData
            );

            alert(
                "Avatar Updated"
            );

            fetchUser();
        } catch (error) {
            console.log(error);
        }
    };
    const handleCoverUpload =
    async () => {
        if (!coverFile) return;

        try {
            const formData =
                new FormData();

            formData.append(
                "coverImage",
                coverFile
            );

            await updateCoverImage(
                formData
            );

            alert(
                "Cover Updated"
            );

            fetchUser();
        } catch (error) {
            console.log(error);
        }
    };

    if (!user) {
        return (
            <h1 className="p-5">
                Loading...
            </h1>
        );
    }

    return (
        <div className="p-6 max-w-xl">

            <h1 className="text-3xl font-bold mb-6">
                My Profile
            </h1>

            <div className="border p-5 rounded shadow">

                <p>
                    <strong>
                        Username:
                    </strong>{" "}
                    {user.username}
                </p>

                <p>
                    <strong>
                        Email:
                    </strong>{" "}
                    {user.email}
                </p>

                <p>
                    <strong>
                        Full Name:
                    </strong>{" "}
                    {user.fullName}
                </p>

            </div>
            <div className="mt-6">

    <h2 className="text-xl font-bold">
        Avatar
    </h2>

    <img
        src={user.avatar}
        alt="avatar"
        className="w-32 h-32 rounded-full object-cover mt-2"
    />

    <input
        type="file"
        onChange={(e) =>
            setAvatarFile(
                e.target.files[0]
            )
        }
        className="mt-3"
    />

    <button
        onClick={
            handleAvatarUpload
        }
        className="bg-green-600 text-white px-4 py-2 rounded mt-2"
    >
        Update Avatar
    </button>

</div>

<div className="mt-6">

    <h2 className="text-xl font-bold">
        Cover Image
    </h2>

    {user.coverImage && (
        <img
            src={
                user.coverImage
            }
            alt="cover"
            className="w-full max-w-lg rounded mt-2"
        />
    )}

    <input
        type="file"
        onChange={(e) =>
            setCoverFile(
                e.target.files[0]
            )
        }
        className="mt-3"
    />

    <button
        onClick={
            handleCoverUpload
        }
        className="bg-purple-600 text-white px-4 py-2 rounded mt-2"
    >
        Update Cover
    </button>

</div>

            <form
                onSubmit={
                    handleUpdate
                }
                className="mt-6 flex flex-col gap-4"
            >
                <input
                    type="text"
                    value={fullName}
                    onChange={(e) =>
                        setFullName(
                            e.target.value
                        )
                    }
                    className="border p-2"
                />

                <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                        setEmail(
                            e.target.value
                        )
                    }
                    className="border p-2"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded"
                >
                    Update Profile
                </button>

            </form>

        </div>
    );
}

export default Profile;