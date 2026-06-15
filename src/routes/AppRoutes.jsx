import { Route, Routes } from "react-router-dom";

import Channel from "../pages/Channel";
import Dashboard from "../pages/Dashboard";
import EditVideo from "../pages/EditVideo";
import History from "../pages/History";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Playlist from "../pages/Playlist";
import PlaylistDetails from "../pages/PlaylistDetails";
import Profile from "../pages/Profile";
import Register from "../pages/Register";
import Search from "../pages/Search";
import Subscriptions from "../pages/Subscriptions";
import Upload from "../pages/Upload";
import Video from "../pages/Video";

function AppRoutes() {
    return (
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route path="/upload" element={<Upload />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/video/:videoId" element={<Video />} />
    <Route path="/subscriptions" element={<Subscriptions />} />
    <Route path="/playlists" element={<Playlist />} />
    <Route path="/channel/:username" element={<Channel />} />
    <Route path="/edit-video" element={<EditVideo />} />
    <Route path="/search/:query"element={<Search />} />
    <Route path="/playlist/:playlistId" element={<PlaylistDetails />} />
    <Route path="/history" element={<History />} />
    <Route path="/profile" element={<Profile />} />
    </Routes>
    );
}

export default AppRoutes;