import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Loading from "../components/Loading";
import { searchAnime } from "../services/api";

function SearchResult() {
  const navigate = useNavigate();
  const { query } = useParams();

  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await searchAnime(query);

        setAnimeList(res?.data?.animeList || []);
      } catch (err) {
        console.error(err);
        setAnimeList([]);
      } finally {
        setLoading(false);
      }
    };

    if (query) fetchData();
  }, [query]);

  return (
    <div className="flex w-full flex-col gap-5">

      {/* HEADER */}
      <section className="border border-zinc-800 bg-[#111114] p-4 shadow-[5px_5px_0px_#000] md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500">
              Search Result
            </p>

            <div className="relative mt-3 overflow-hidden">
              <div className="absolute left-0 top-0 z-10 h-full w-6 bg-linear-to-r from-[#111114] to-transparent" />
              <div className="absolute right-0 top-0 z-10 h-full w-6 bg-linear-to-l from-[#111114] to-transparent" />

              <div className="flex w-max animate-marquee">
                <h1 className="whitespace-nowrap pr-16 text-2xl font-black uppercase tracking-[0.08em] text-white sm:text-3xl lg:text-4xl">
                  Search : {query}
                </h1>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 border border-zinc-800 bg-[#18181b] px-4 py-3">
            <span className="h-2 w-2 animate-pulse bg-zinc-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">
              {animeList.length} Results
            </span>
          </div>

        </div>
      </section>

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loading />
        </div>
      ) : animeList.length === 0 ? (
        <section className="flex min-h-75 flex-col items-center justify-center border border-zinc-800 bg-[#111114] p-10 text-center shadow-[5px_5px_0px_#000]">
          <h2 className="text-2xl font-black uppercase tracking-widest text-white">
            No Result Found
          </h2>
        </section>
      ) : (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">

          {animeList.map((anime, i) => (
            <article
              key={i}
              onClick={() => navigate(`/anime/${anime.animeId}`)}
              className="group relative cursor-pointer overflow-hidden border border-zinc-800 bg-[#111114] shadow-[4px_4px_0px_#000] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-600"
            >

              {/* 🔥 GRID SCAN OVERLAY */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[10px_10px]" />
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
              <div className="p-3 relative z-10">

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

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-500">
                    {anime.status || "Unknown"}
                  </span>

                  <span className="text-[11px] font-bold text-zinc-400">
                    EP {anime.episodes || "?"}
                  </span>
                </div>

              </div>
            </article>
          ))}

        </section>
      )}

      {/* ANIMATION */}
      <style>
        {`
          @keyframes scanMove {
            0% { transform: translateY(-120%); }
            100% { transform: translateY(220%); }
          }
        `}
      </style>

    </div>
  );
}

export default SearchResult;