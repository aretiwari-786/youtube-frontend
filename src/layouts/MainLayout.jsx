import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout({
    children,
    darkMode,
    setDarkMode,
}) {
    const [sidebarOpen,
        setSidebarOpen] =
        useState(false);

    return (
        <>
            <Navbar
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <button
                onClick={() =>
                    setSidebarOpen(
                        !sidebarOpen
                    )
                }
                className="md:hidden m-3 px-4 py-2 bg-gray-700 text-white rounded"
            >
                ☰ Menu
            </button>

            <div className="flex">

                <Sidebar
                    sidebarOpen={
                        sidebarOpen
                    }
                    setSidebarOpen={
                        setSidebarOpen
                    }
                />

                <main className="flex-1 p-4">
                    {children}
                </main>

            </div>
        </>
    );
}

export default MainLayout;