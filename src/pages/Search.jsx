import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/Loading";


function SearchResult() {
  const navigate = useNavigate();
  const { query } = useParams();

  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://www.sankavollerei.com/anime/search/${query}`
        );

        const json = await res.json();

        setAnimeList(json?.data?.animeList || []);
      } catch (err) {
        console.error(err);
        setAnimeList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-white text-2xl font-bold tracking-wide">
          SEARCH: {query}
        </h1>
      </div>

      {/* GRID */}
      {loading ? (
        <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>
      ) : animeList.length === 0 ? (
        <p className="text-white">No result found</p>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">

          {animeList.map((anime, i) => (
            <div
              key={i}
              onClick={() => navigate(`/anime/${anime.animeId}`)}
              className="group relative overflow-hidden w-full aspect-2/3 cursor-pointer"
            >

              <div className="w-full h-full bg-[#E8ECEF]/90 overflow-hidden transition-all duration-300 md:group-hover:scale-105">

                <img
                  src={anime.poster}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />

                <div
                  className="
                  absolute bottom-0 left-0 w-full 
                  bg-[#0F1115]/90 text-white p-3
                  translate-y-0
                  md:translate-y-full md:group-hover:translate-y-0
                  transition-all duration-300
                  "
                >
                  <p className="text-sm font-bold line-clamp-2">
                    {anime.title}
                  </p>

                  <p className="text-xs text-white/70">
                    {anime.status}
                  </p>

                  <p className="text-xs text-[#FFD24A]">
                    ⭐ {anime.score}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default SearchResult;