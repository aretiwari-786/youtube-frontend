import { useState } from "react";
import { uploadVideo } from "../services/uploadService";

function Upload() {
    const [title, setTitle] = useState("");
    const [description, setDescription] =
        useState("");
    const [videoFile, setVideoFile] =
        useState(null);
    const [thumbnail, setThumbnail] =
        useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append(
                "title",
                title
            );

            formData.append(
                "description",
                description
            );

            formData.append(
                "videoFile",
                videoFile
            );

            formData.append(
                "thumbnail",
                thumbnail
            );

            const res =
                await uploadVideo(formData);

            console.log(res);

            alert(
                "Video Uploaded Successfully"
            );
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                    "Upload Failed"
            );
        }
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl mb-5">
                Upload Video
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 max-w-lg"
            >
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }
                    className="border p-2"
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }
                    className="border p-2"
                    required
                />

                <input
                    type="file"
                    accept="video/*"
                    onChange={(e) =>
                        setVideoFile(
                            e.target.files[0]
                        )
                    }
                    required
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setThumbnail(
                            e.target.files[0]
                        )
                    }
                    required
                />

                <button
                    type="submit"
                    className="bg-black text-white p-2"
                >
                    Upload
                </button>
            </form>
        </div>
    );
}

export default Upload;