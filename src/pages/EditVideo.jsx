import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateVideo } from "../services/videoService";

function EditVideo() {
    const location = useLocation();
    const navigate = useNavigate();

    const video = location.state?.video;

    const [title, setTitle] = useState(
        video?.title || ""
    );

    const [description, setDescription] =
        useState(video?.description || "");

    const [thumbnail, setThumbnail] =
        useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData =
                new FormData();

            formData.append(
                "title",
                title
            );

            formData.append(
                "description",
                description
            );

            if (thumbnail) {
                formData.append(
                    "thumbnail",
                    thumbnail
                );
            }

            await updateVideo(
                video._id,
                formData
            );

            alert(
                "Video updated successfully"
            );

            navigate("/dashboard");
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data
                    ?.message ||
                    "Update Failed"
            );
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-5">
                Edit Video
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 max-w-lg"
            >
                <input
                    type="text"
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }
                    className="border p-2"
                />

                <textarea
                    value={description}
                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }
                    className="border p-2"
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setThumbnail(
                            e.target.files[0]
                        )
                    }
                />

                <button
                    className="bg-blue-600 text-white p-2"
                >
                    Update Video
                </button>
            </form>
        </div>
    );
}

export default EditVideo;