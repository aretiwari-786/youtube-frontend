import { Link } from "react-router-dom";

function Sidebar({
    sidebarOpen,
    setSidebarOpen,
}) {
    return (
        <aside
            className={`
        fixed md:static
        top-0 left-0
        z-50
        w-64
        min-h-screen
        border-r
        bg-white
        text-black
        dark:bg-gray-900
        dark:text-white
        transform
        transition-transform
        duration-300
        ${
            sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full md:translate-x-0"
                }
            `}
        >
            <div className="p-5">

                <h2 className="text-xl font-bold mb-6">
                    Menu
                </h2>

                <nav className="flex flex-col gap-2">

                    <Link
                        to="/"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        🏠 Home
                    </Link>

                    <Link
                        to="/history"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        🕒 History
                    </Link>

                    <Link
                        to="/subscriptions"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        📺 Subscriptions
                    </Link>

                    <Link
                        to="/playlists"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        🎵 Playlists
                    </Link>

                    <Link
                        to="/upload"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        📤 Upload
                    </Link>

                    <Link
                        to="/dashboard"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        📊 Dashboard
                    </Link>

                    <Link
                        to="/profile"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                        className="p-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        👤 Profile
                    </Link>

                </nav>

            </div>
        </aside>
    );
}

export default Sidebar;