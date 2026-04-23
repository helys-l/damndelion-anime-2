import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";


function AnimeList() {
  const navigate = useNavigate();

  const [animeData, setAnimeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "https://www.sankavollerei.com/anime/unlimited"
        );
        const json = await res.json();

        setAnimeData(json.data.list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* TITLE */}
      <h1 className={`text-2xl font-bold tracking-wide ${theme.text}`}>
        ANIME LIST
      </h1>

      {loading ? (
        <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>
      ) : (
        <>
          {/* 🔥 TOP NAV BUTTONS */}
          <div className="flex flex-wrap gap-2">
            {animeData.map((group, i) => (
              <button
                key={group.startWith}
                onClick={() => {
                  setActiveIndex(i);
                  scrollTo(`section-${group.startWith}`);
                }}
                className={`
                  px-3 py-1 text-sm font-bold transition
                  ${
                    activeIndex === i
                      ? `${theme.Button}`
                      : `${theme.card} ${theme.text}`
                  }
                `}
              >
                {group.startWith}
              </button>
            ))}
          </div>

          {/* 🔥 LIST */}
          <div className="flex flex-col gap-8 overflow-y-auto pr-2">

            {animeData.map((group) => (
              <div
                key={group.startWith}
                id={`section-${group.startWith}`}
                className="flex flex-col gap-3"
              >

                {/* HEADER BOX */}
                <h2
                  className={`
                    ${theme.card} ${theme.text}
                    text-xl font-bold
                    px-4 py-3 rounded-md
                    flex items-start justify-start
                  `}
                >
                  {group.startWith}
                </h2>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">

                  {group.animeList.map((anime) => (
                    <div
                      key={anime.animeId}
                      onClick={() => navigate(`/anime/${anime.animeId}`)}
                      className={`
                        px-3 py-2 text-sm font-semibold
                        ${theme.card} ${theme.text}
                        hover:translate-x-1 transition
                      `}
                    >
                      {anime.title}
                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>
        </>
      )}
    </div>
  );
}

export default AnimeList;