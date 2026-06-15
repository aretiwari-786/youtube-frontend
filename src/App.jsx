import { useEffect, useState } from "react";
import MainLayout from "./layouts/MainLayout";
import AppRoutes from "./routes/AppRoutes";

function App() {
    const [darkMode, setDarkMode] =
        useState(
            localStorage.getItem(
                "darkMode"
            ) === "true"
        );

    useEffect(() => {
        localStorage.setItem(
            "darkMode",
            darkMode
        );
    }, [darkMode]);

    return (
        <div
            className={
                darkMode
                    ? "dark bg-black text-white min-h-screen"
                    : "bg-white text-black min-h-screen"
            }
        >
            <MainLayout
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            >
                <AppRoutes />
            </MainLayout>
        </div>
    );
}

export default App;