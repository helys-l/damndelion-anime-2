import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { getOngoing } from "../services/api";

function Ongoing() {
  const navigate = useNavigate();

  const [animeList, setAnimeList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // FETCH
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getOngoing(currentPage);

        setAnimeList(res?.data?.animeList || []);
        setCurrentPage(res?.pagination?.currentPage || 1);
        setTotalPage(res?.pagination?.totalPages || 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage]);

  // PAGINATION
  const getPages = () => {
    const pages = [];

    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
      if (i >= 1 && i <= totalPage) pages.push(i);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <section className="mx-auto w-full max-w-360 space-y-5 px-3 py-4 md:px-5">

      {/* TOPBAR */}
      <header className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Anime Directory
            </p>

            <h1 className="mt-2 text-2xl font-black tracking-[0.08em] text-white md:text-3xl">
              ONGOING ANIME
            </h1>
          </div>

          {/* PAGINATION TOP */}
          <nav className="flex flex-wrap items-center gap-2">
            {currentPage > 3 && (
              <button
                onClick={() => setCurrentPage(1)}
                className="border border-zinc-800 bg-[#18181b] px-3 py-2 text-xs font-bold text-zinc-300 hover:border-zinc-600"
              >
                1
              </button>
            )}

            {currentPage > 4 && <span className="px-1 text-sm text-zinc-500">...</span>}

            {pages.map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-3 py-2 text-xs font-black transition-all duration-200 ${
                  p === currentPage
                    ? "border border-zinc-300 bg-zinc-100 text-black"
                    : "border border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600"
                }`}
              >
                {p}
              </button>
            ))}

            {currentPage < totalPage - 3 && (
              <span className="px-1 text-sm text-zinc-500">...</span>
            )}

            {currentPage < totalPage - 2 && (
              <button
                onClick={() => setCurrentPage(totalPage)}
                className="border border-zinc-800 bg-[#18181b] px-3 py-2 text-xs font-bold text-zinc-300 hover:border-zinc-600"
              >
                {totalPage}
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <section
          aria-label="Ongoing Anime List"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7"
        >
          {animeList.map((anime) => (
            <article
              key={anime.animeId}
              onClick={() => navigate(`/anime/${anime.animeId}`)}
              className="
                group relative cursor-pointer overflow-hidden
                border border-zinc-800 bg-[#111114]
                shadow-[4px_4px_0px_#000]
                transition-all duration-300
                hover:-translate-y-1 hover:border-zinc-500 hover:shadow-[6px_6px_0px_#000]
              "
            >
              {/* 🔥 SCAN GRID OVERLAY (HOVER EFFECT) */}
              <div
                className="
                  pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                  transition-opacity duration-300
                  bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]
                  bg-size-[14px_14px]
                "
              />

              {/* SCAN LINE ANIMATION */}
              <div
                className="
                  pointer-events-none absolute inset-0
                  opacity-0 group-hover:opacity-100
                "
              >
                <div
                  className="
                    absolute left-0 top-full h-full w-full
                    bg-linier-to-b from-transparent via-cyan-400/10 to-transparent
                    animate-[scanMove_1.8s_linear_infinite]
                  "
                />
              </div>

              {/* IMAGE */}
              <figure className="relative aspect-3/4 overflow-hidden bg-black">
                <img
                  src={anime.poster}
                  alt={anime.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
                />

                <div className="absolute inset-0 bg-linier-to-t from-black via-black/10 to-transparent" />

                {/* subtle scanline */}
                <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.9)_50%)] bg-size-[100%_4px]" />
              </figure>

              {/* INFO */}
              <div className="space-y-3 border-t border-zinc-800 bg-[#18181b] p-3">
                <h2 className="line-clamp-2 min-h-10 text-sm font-black leading-snug text-white">
                  {anime.title}
                </h2>

                <div className="flex items-center justify-between gap-2">
                  <span className="border border-zinc-700 bg-[#111114] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-300">
                    EP {anime.episodes}
                  </span>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-500">
                    {anime.releaseDay}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* BOTTOM PAGINATION */}
      <footer className="flex flex-wrap justify-center gap-2 pt-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`px-3 py-2 text-xs font-black transition-all duration-200 ${
              p === currentPage
                ? "border border-zinc-300 bg-zinc-100 text-black"
                : "border border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600"
            }`}
          >
            {p}
          </button>
        ))}
      </footer>


    </section>
  );
}

export default Ongoing;