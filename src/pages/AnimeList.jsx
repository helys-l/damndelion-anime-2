import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ListOrdered } from "lucide-react";

import Loading from "../components/Loading";
import { getAnimeList } from "../services/api";

function AnimeList() {
  const navigate = useNavigate();

  const [animeData, setAnimeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);

  // FETCH
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getAnimeList();
        setAnimeData(res?.data?.list || []);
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
    <section className="w-full">

      {/* HEADER */}
      <header className="mb-5 border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-zinc-300" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                Complete Anime Directory
              </p>
            </div>

            <h1 className="mt-3 text-2xl font-black tracking-[0.08em] text-white md:text-3xl">
              ANIME LIST
            </h1>
          </div>

          <div className="flex items-center gap-3 border border-zinc-800 bg-[#18181b] px-4 py-3">
            <ListOrdered size={18} className="text-zinc-400" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                Total Sections
              </p>
              <h2 className="mt-1 text-sm font-bold tracking-[0.12em] text-white">
                {animeData.length}
              </h2>
            </div>
          </div>
        </div>
      </header>

      {/* LOADING */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <>
          {/* NAV */}
          <section className="mb-5 border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">
            <div className="flex flex-wrap gap-2">
              {animeData.map((group, i) => (
                <button
                  key={group.startWith}
                  onClick={() => {
                    setActiveIndex(i);
                    scrollTo(`section-${group.startWith}`);
                  }}
                  className={`
                    min-w-10.5 border px-3 py-2 text-xs font-black tracking-[0.15em]
                    transition-all duration-200
                    ${
                      activeIndex === i
                        ? "border-zinc-300 bg-zinc-100 text-black"
                        : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600 hover:bg-[#1d1d21]"
                    }
                  `}
                >
                  {group.startWith}
                </button>
              ))}
            </div>
          </section>

          {/* LIST */}
          <div className="space-y-6">

            {animeData.map((group) => (
              <section
                key={group.startWith}
                id={`section-${group.startWith}`}
                className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]"
              >
                {/* HEADER */}
                <header className="mb-4 flex items-center justify-between border border-zinc-800 bg-[#18181b] px-4 py-3">
                  <h2 className="text-xl font-black tracking-[0.08em] text-white">
                    {group.startWith}
                  </h2>

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                    {group.animeList.length} Anime
                  </span>
                </header>

                {/* GRID */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                  {group.animeList.map((anime) => (
                    <article
                      key={anime.animeId}
                      onClick={() => navigate(`/anime/${anime.animeId}`)}
                      className="
                        group relative cursor-pointer overflow-hidden
                        border border-zinc-800 bg-[#18181b]
                        px-4 py-3
                        transition-all duration-200
                        hover:border-zinc-600 hover:bg-[#1d1d21]
                      "
                    >

                      {/* 🔥 GRID SCAN OVERLAY */}
                      <div
                        className="
                          pointer-events-none absolute inset-0 opacity-0
                          group-hover:opacity-100 transition-opacity duration-300
                          bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]
                          bg-size-[12px_12px]
                        "
                      />

                      {/* 🔥 SCAN SWEEP LINE */}
                      <div
                        className="
                          pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                        "
                      >
                        <div
                          className="
                            absolute left-0 top-[-120%] h-full w-full
                            bg-linier-to-b from-transparent via-white/10 to-transparent
                            animate-[scanMove_1.5s_linear_infinite]
                          "
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="relative flex items-start justify-between gap-3">

                        <h3 className="line-clamp-2 text-sm font-bold leading-relaxed text-zinc-200 transition-colors duration-200 group-hover:text-white">
                          {anime.title}
                        </h3>

                        <span className="mt-1 h-2 w-2 shrink-0 bg-zinc-600 transition-all duration-200 group-hover:bg-zinc-200" />
                      </div>

                    </article>
                  ))}

                </div>
              </section>
            ))}

          </div>
        </>
      )}

    </section>
  );
}

export default AnimeList;