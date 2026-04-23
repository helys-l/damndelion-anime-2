import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";


function Completed() {
  const navigate = useNavigate();

  const [animeList, setAnimeList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://www.sankavollerei.com/anime/complete-anime?page=${currentPage}`
        );
        const json = await res.json();

        setAnimeList(json.data.animeList);
        setCurrentPage(json.pagination.currentPage);
        setTotalPage(json.pagination.totalPages);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage]);

  const getPages = () => {
    const pages = [];
    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
      if (i >= 1 && i <= totalPage) pages.push(i);
    }
    return pages;
  };

  const pages = getPages();

  const pageBtn = (p) =>
    p === currentPage
      ? theme.Button
      : `${theme.card} ${theme.text}`;

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-white text-2xl font-bold tracking-wide">
          COMPLETED
        </h1>

        <div className="flex gap-2 flex-wrap">

          {currentPage > 3 && (
            <button
              onClick={() => setCurrentPage(1)}
              className={`${theme.card} ${theme.text} px-3 py-1 text-sm`}
            >
              1
            </button>
          )}

          {currentPage > 4 && <span className="text-white">...</span>}

          {pages.map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`px-3 py-1 text-sm font-bold ${pageBtn(p)}`}
            >
              {p}
            </button>
          ))}

          {currentPage < totalPage - 3 && (
            <span className="text-white">...</span>
          )}

          {currentPage < totalPage - 2 && (
            <button
              onClick={() => setCurrentPage(totalPage)}
              className={`${theme.card} ${theme.text} px-3 py-1 text-sm`}
            >
              {totalPage}
            </button>
          )}
        </div>
      </div>

      {/* GRID (UNCHANGED UI) */}
      {loading ? (
        <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">

          {animeList.map((anime) => (
            <div
              key={anime.animeId}
              onClick={() => navigate(`/anime/${anime.animeId}`)}
              className="group relative overflow-hidden w-full aspect-2/3"
            >

              <div className="w-full h-full bg-[#E8ECEF]/90 overflow-hidden transition-all duration-300 md:group-hover:scale-105">

                <img
                  src={anime.poster}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full bg-[#0F1115]/90 text-white p-3 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-all duration-300">

                  <p className="text-sm font-bold line-clamp-2">
                    {anime.title}
                  </p>

                  <p className="text-xs opacity-70">
                    EP {anime.episodes}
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

      {/* BOTTOM PAGINATION (SAME LOGIC FIXED) */}
      <div className="flex justify-center gap-2 flex-wrap">

        {currentPage > 3 && (
          <button
            onClick={() => setCurrentPage(1)}
            className={`${theme.card} ${theme.text} px-3 py-1 text-sm`}
          >
            1
          </button>
        )}

        {currentPage > 4 && <span className="text-white">...</span>}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`px-3 py-1 text-sm font-bold ${pageBtn(p)}`}
          >
            {p}
          </button>
        ))}

        {currentPage < totalPage - 3 && (
          <span className="text-white">...</span>
        )}

        {currentPage < totalPage - 2 && (
          <button
            onClick={() => setCurrentPage(totalPage)}
            className={`${theme.card} ${theme.text} px-3 py-1 text-sm`}
          >
            {totalPage}
          </button>
        )}
      </div>
    </div>
  );
}

export default Completed;