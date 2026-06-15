import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  createPlaylist,
  getUserPlaylists,
} from "../services/playlistService";

function Playlist() {
    const [playlists, setPlaylists] =
        useState([]);

    const [name, setName] =
        useState("");

    const [description, setDescription] =
        useState("");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {
        fetchPlaylists();
    }, []);

    const fetchPlaylists = async () => {
        try {
            const res =
                await getUserPlaylists(
                    user._id
                );

            setPlaylists(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleCreatePlaylist =
        async (e) => {
            e.preventDefault();

            try {
                await createPlaylist({
                    name,
                    description,
                });

                alert(
                    "Playlist created successfully"
                );

                setName("");
                setDescription("");

                fetchPlaylists();
            } catch (error) {
                console.log(error);

                alert(
                    error.response?.data
                        ?.message ||
                        "Failed to create playlist"
                );
            }
        };

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                My Playlists
            </h1>

            <div className="space-y-4 mb-10">

                {playlists.length === 0 && (
                    <p>
                        No playlists yet
                    </p>
                )}

                {playlists.map(
                    (playlist) => (
                        <div
                            key={
                                playlist._id
                            }
                            className="border p-4 rounded shadow"
                        >
                            <Link
                                to={`/playlist/${playlist._id}`}
                                className="text-xl font-bold text-blue-600"
                                >
                                {playlist.name}
                              </Link>

                            <p>
                                {
                                    playlist.description
                                }
                            </p>

                            <p className="mt-2">
                                Videos:{" "}
                                {
                                    playlist
                                        .videos
                                        ?.length
                                }
                            </p>
                        </div>
                    )
                )}

            </div>

            <div className="border p-5 rounded shadow">

                <h2 className="text-2xl font-bold mb-4">
                    Create Playlist
                </h2>

                <form
                    onSubmit={
                        handleCreatePlaylist
                    }
                    className="flex flex-col gap-4"
                >
                    <input
                        type="text"
                        placeholder="Playlist Name"
                        value={name}
                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }
                        className="border p-2"
                        required
                    />

                    <textarea
                        placeholder="Description"
                        value={
                            description
                        }
                        onChange={(e) =>
                            setDescription(
                                e.target.value
                            )
                        }
                        className="border p-2"
                        required
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white p-2 rounded"
                    >
                        Create Playlist
                    </button>
                </form>

            </div>

        </div>
    );
}

export default Playlist;