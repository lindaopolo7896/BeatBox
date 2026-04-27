import "./App.css";
import NavBar from "./components/NavBar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TracksPage from "./pages/TracksPage";
import AlbumsPage from "./pages/AlbumsPage";
import ArtistsPage from "./pages/ArtistsPage";
import GenrePage from "./pages/GenrePage";
import TopBar from "./components/TopBar";

function App() {
  return (
    <div className="bg-[#0B0F1A] min-h-screen">
      <NavBar />
      <div className="flex ">
        <TopBar />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/tracks" element={<TracksPage />} />
          <Route path="/albums" element={<AlbumsPage />} />
          <Route path="/artists" element={<ArtistsPage />} />
          <Route path="/genres" element={<GenrePage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
