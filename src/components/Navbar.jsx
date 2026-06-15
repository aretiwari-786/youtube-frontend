import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({
    darkMode,
    setDarkMode,
}) {
    const { user, logout } = useAuth();

    const [search, setSearch] =
        useState("");

    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (!search.trim()) return;

        navigate(
            `/search/${search}`
        );
    };

    return (
        <nav className="flex justify-between items-center px-6 py-4 shadow-md">

            <h1 className="text-2xl font-bold">
                YouTube Clone
            </h1>

            <form
                onSubmit={handleSearch}
                className="flex gap-2"
            >
                <input
    type="text"
    placeholder="Search videos..."
    value={search}
    onChange={(e) =>
        setSearch(e.target.value)
    }
    className="
        border
        px-3
        py-1
        rounded
        bg-white
        text-black
        dark:bg-gray-800
        dark:text-white
        dark:border-gray-600
    "
/>

                <button
                    type="submit"
                    className="bg-gray-800 text-white px-4 py-1 rounded"
                >
                    Search
                </button>
            </form>

            <div className="flex gap-5 items-center">

                <Link to="/">
                    Home
                </Link>

                <Link to="/history">
                    History
                </Link>
                <Link to="/profile">
                    Profile
                </Link>

                <Link to="/upload">
                    Upload
                </Link>

                <Link to="/dashboard">
                    Dashboard
                </Link>

                <button
                    onClick={() =>
                        setDarkMode(
                            !darkMode
                        )
                    }
                    className="bg-gray-600 text-white px-3 py-1 rounded"
                >
                    {darkMode
                        ? "☀ Light"
                        : "🌙 Dark"}
                </button>

                {user ? (
                    <>
                        <span>
                            Hello,{" "}
                            {user.username}
                        </span>

                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login">
                        Login
                    </Link>
                )}

            </div>

        </nav>
    );
}

export default Navbar;