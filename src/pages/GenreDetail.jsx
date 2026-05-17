import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loading from "../components/Loading";
import { getGenreAnime } from "../services/api";

function Genre() {
  const navigate = useNavigate();
  const { genreId } = useParams();

  const [animeList, setAnimeList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getGenreAnime(genreId, currentPage);

        setAnimeList(res?.data?.animeList || []);
        setCurrentPage(res?.pagination?.currentPage || 1);
        setTotalPage(res?.pagination?.totalPages || 1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (genreId) fetchData();
  }, [genreId, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [genreId]);

  const getPages = () => {
    const pages = [];
    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
      if (i >= 1 && i <= totalPage) pages.push(i);
    }
    return pages;
  };

  const pages = getPages();

  return (
    <div className="flex w-full flex-col gap-5">

      {/* TOPBAR */}
      <section className="border border-zinc-800 bg-[#111114] p-4 shadow-[5px_5px_0px_#000] md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
              Anime Genre
            </p>

            <div className="relative mt-3 overflow-hidden">
              <div className="absolute left-0 top-0 z-10 h-full w-6 bg-linier-to-r from-[#111114] to-transparent" />
              <div className="absolute right-0 top-0 z-10 h-full w-6 bg-linier-to-l from-[#111114] to-transparent" />

              <div className="flex w-max animate-marquee">
                <h1 className="whitespace-nowrap pr-16 text-2xl font-black uppercase tracking-[0.08em] text-white sm:text-3xl lg:text-4xl">
                  Genre : {genreId}
                </h1>
              </div>
            </div>
          </div>

          {/* PAGINATION TOP */}
          <div className="flex flex-wrap gap-2">
            {currentPage > 3 && (
              <>
                <button
                  onClick={() => setCurrentPage(1)}
                  className="border border-zinc-700 bg-[#18181b] px-3 py-2 text-xs font-bold text-zinc-300 hover:border-zinc-500 hover:bg-zinc-200 hover:text-black"
                >
                  1
                </button>
                <div className="flex items-center px-1 text-zinc-500">...</div>
              </>
            )}

            {pages.map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-3 py-2 text-xs font-black transition-all ${
                  p === currentPage
                    ? "border border-zinc-200 bg-zinc-100 text-black"
                    : "border border-zinc-700 bg-[#18181b] text-zinc-300 hover:border-zinc-500 hover:bg-zinc-200 hover:text-black"
                }`}
              >
                {p}
              </button>
            ))}

            {currentPage < totalPage - 3 && (
              <>
                <div className="flex items-center px-1 text-zinc-500">...</div>
                <button
                  onClick={() => setCurrentPage(totalPage)}
                  className="border border-zinc-700 bg-[#18181b] px-3 py-2 text-xs font-bold text-zinc-300 hover:border-zinc-500 hover:bg-zinc-200 hover:text-black"
                >
                  {totalPage}
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <>
          {/* GRID */}
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">

            {animeList.map((anime) => (
              <article
                key={anime.animeId}
                onClick={() => navigate(`/anime/${anime.animeId}`)}
                className="group relative cursor-pointer overflow-hidden border border-zinc-800 bg-[#111114] shadow-[4px_4px_0px_#000] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600"
              >

                {/* 🔥 GRID SCAN EFFECT */}
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[10px_10px]" />

                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100">
                  <div className="absolute left-0 top-[-120%] h-full w-full bg-linier-to-b from-transparent via-white/10 to-transparent animate-[scanMove_1.4s_linear_infinite]" />
                </div>

                {/* POSTER */}
                <figure className="relative aspect-3/4 overflow-hidden border-b border-zinc-800 bg-black">
                  <img
                    src={anime.poster}
                    alt={anime.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-linier-to-t from-black via-black/10 to-transparent" />

                  <div className="absolute right-2 top-2 border border-zinc-700 bg-black/80 px-2 py-1 text-[10px] font-black text-zinc-200 backdrop-blur-sm">
                    ⭐ {anime.score || "N/A"}
                  </div>
                </figure>

                {/* INFO */}
                <div className="p-3">
                  <div className="relative overflow-hidden">
                    <div className="flex w-max animate-marquee">
                      <h2 className="whitespace-nowrap pr-10 text-sm font-black text-white">
                        {anime.title}
                      </h2>
                      <h2 className="whitespace-nowrap pr-10 text-sm font-black text-white">
                        {anime.title}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1">
                    <p className="line-clamp-1 text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-500">
                      {anime.studios || "Unknown Studio"}
                    </p>

                    <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400">
                      <span>{anime.season || "Unknown"}</span>
                      <span>EP {anime.episodes || "?"}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}

          </section>

          {/* BOTTOM PAGINATION */}
          <section className="mt-4 flex flex-wrap justify-center gap-2 border border-zinc-800 bg-[#111114] p-4 shadow-[5px_5px_0px_#000]">
            {pages.map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-3 py-2 text-xs font-black transition-all ${
                  p === currentPage
                    ? "border border-zinc-200 bg-zinc-100 text-black"
                    : "border border-zinc-700 bg-[#18181b] text-zinc-300 hover:border-zinc-500 hover:bg-zinc-200 hover:text-black"
                }`}
              >
                {p}
              </button>
            ))}
          </section>
        </>
      )}


    </div>
  );
}

export default Genre;