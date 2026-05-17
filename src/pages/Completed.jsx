import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { getCompletedAnime } from "../services/api";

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

        const res = await getCompletedAnime(currentPage);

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

  const getPages = () => {
    const pages = [];
    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
      if (i >= 1 && i <= totalPage) pages.push(i);
    }
    return pages;
  };

  const pages = getPages();

  return (
    <main className="flex flex-col gap-5">

      {/* TOPBAR */}
      <section className="border border-zinc-800 bg-[#111114] px-4 py-4 shadow-[4px_4px_0px_#000] sm:px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              Anime Archive
            </p>

            <h1 className="mt-2 text-2xl font-black tracking-[0.08em] text-white sm:text-3xl">
              COMPLETED
            </h1>
          </div>

          {/* PAGINATION TOP */}
          <nav className="flex flex-wrap items-center gap-2">
            {getPages().map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`min-w-10.5 border px-3 py-2 text-xs font-black transition-all duration-200 ${
                  p === currentPage
                    ? "border-zinc-300 bg-zinc-100 text-black"
                    : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800"
                }`}
              >
                {p}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center border border-zinc-800 bg-[#111114]">
          <Loading />
        </div>
      ) : (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">

          {animeList.map((anime) => (
            <article
              key={anime.animeId}
              onClick={() => navigate(`/anime/${anime.animeId}`)}
              className="
                group relative cursor-pointer overflow-hidden
                border border-zinc-800 bg-[#111114]
                transition-all duration-300
                hover:-translate-y-0.5 hover:border-zinc-600
              "
            >

              {/* 🔥 GRID SCAN HOVER LAYER */}
              <div
                className="
                  pointer-events-none absolute inset-0 opacity-0
                  group-hover:opacity-100 transition-opacity duration-300
                  bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]
                  bg-size-[12px_12px]
                "
              />

              {/* 🔥 SCAN SWEEP LINE */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100">
                <div
                  className="
                    absolute left-0 top-[-120%] h-full w-full
                    bg-linier-to-b from-transparent via-white/10 to-transparent
                    animate-[scanMove_1.6s_linear_infinite]
                  "
                />
              </div>

              {/* IMAGE */}
              <div className="relative aspect-3/4 overflow-hidden bg-black">
                <img
                  src={anime.poster}
                  alt={anime.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />

                <div className="absolute inset-0 bg-linier-to-t from-black via-black/10 to-transparent" />

                {/* SCANLINE STATIC */}
                <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.8)_50%)] bg-size-[100%_4px]" />
              </div>

              {/* CONTENT */}
              <div className="border-t border-zinc-800 bg-[#18181b] p-3">

                {/* TITLE MARQUEE (KEEP ORIGINAL) */}
                <div className="overflow-hidden border-b border-zinc-800 pb-2">
                  <div className="marquee-track">
                    <h2 className="pr-10 whitespace-nowrap text-sm font-black text-white">
                      {anime.title}
                    </h2>
                    <h2 className="pr-10 whitespace-nowrap text-sm font-black text-white">
                      {anime.title}
                    </h2>
                  </div>
                </div>

                {/* META */}
                <div className="mt-3 flex items-center justify-between gap-2">

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      Episodes
                    </p>
                    <p className="mt-1 text-xs font-bold text-zinc-200">
                      EP {anime.episodes}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      Score
                    </p>
                    <p className="mt-1 text-xs font-bold text-zinc-100">
                      ⭐ {anime.score || "N/A"}
                    </p>
                  </div>

                </div>
              </div>

            </article>
          ))}

        </section>
      )}

      {/* BOTTOM PAGINATION */}
      {!loading && (
        <footer className="flex flex-wrap items-center justify-center gap-2 border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">

          {getPages().map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`min-w-10.5 border px-3 py-2 text-xs font-black transition-all duration-200 ${
                p === currentPage
                  ? "border-zinc-300 bg-zinc-100 text-black"
                  : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800"
              }`}
            >
              {p}
            </button>
          ))}

        </footer>
      )}

    </main>
  );
}

export default Completed;