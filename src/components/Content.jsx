import {
  Routes,
  Route,
} from "react-router-dom";

import {
  Suspense,
  lazy,
} from "react";

import Loading from "./Loading";

// LAZY PAGES
const Home = lazy(() =>
  import("../pages/Home")
);

const Ongoing = lazy(() =>
  import("../pages/Ongoing")
);

const Completed = lazy(() =>
  import("../pages/Completed")
);

const Schedule = lazy(() =>
  import("../pages/Schedule")
);

const Genre = lazy(() =>
  import("../pages/Genre")
);

const GenreDetail = lazy(() =>
  import("../pages/GenreDetail")
);

const AnimeList = lazy(() =>
  import("../pages/AnimeList")
);

const SearchResult = lazy(() =>
  import("../pages/Search")
);

const AnimeDetail = lazy(() =>
  import("../pages/AnimeDetail")
);

const AnimeEpisodeDetail = lazy(() =>
  import("../pages/AnimeEpisodeDetail")
);

function Content() {
  return (
    <main className="w-full">
      <Suspense
        fallback={
          <div className="flex min-h-[70vh] items-center justify-center">
            <Loading />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/ongoing"
            element={<Ongoing />}
          />

          <Route
            path="/completed"
            element={<Completed />}
          />

          <Route
            path="/schedule"
            element={<Schedule />}
          />

          <Route
            path="/genre"
            element={<Genre />}
          />

          <Route
            path="/genre/:genreId"
            element={<GenreDetail />}
          />

          <Route
            path="/list"
            element={<AnimeList />}
          />

          <Route
            path="/search/:query"
            element={<SearchResult />}
          />

          <Route
            path="/anime/:id"
            element={<AnimeDetail />}
          />

          <Route
            path="/episode/:episodeId"
            element={<AnimeEpisodeDetail />}
          />
        </Routes>
      </Suspense>
    </main>
  );
}

export default Content;