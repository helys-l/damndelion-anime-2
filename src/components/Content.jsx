import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Schedule from "../pages/Schedule";
import Genre from "../pages/Genre";
import AnimeList from "../pages/AnimeList";
import Ongoing from "../pages/Ongoing";
import Completed from "../pages/Completed";
import AnimeDetail from "../pages/AnimeDetail";
import GenreDetail from "../pages/GenreDetail";
import AnimeEpisodeDetail from "../pages/AnimeEpisodeDetail";
import SearchResult from "../pages/Search";

function Content() {
  return (
    <main className="flex-1 p-6 text-white overflow-auto">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/completed" element={<Completed />} />
        <Route path="/ongoing" element={<Ongoing />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/list" element={<AnimeList />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/genre/:genreId" element={<GenreDetail />} />
        <Route path="/episode/:episodeId" element={<AnimeEpisodeDetail />} />
        <Route path="/search/:query" element={<SearchResult />} />
        
      </Routes>
    </main>
  );
}

export default Content;