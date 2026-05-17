import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAnimeDetail } from "../services/api";
import Loading from "../components/Loading";

function AnimeDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getAnimeDetail(id);
        setData(res?.data || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="border border-zinc-800 bg-[#111114] px-6 py-5 text-center shadow-[4px_4px_0px_#000]">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
            No Data Found
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-360 flex-col gap-5 px-3 py-4 md:px-5">

      {/* TITLE */}
      <header className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          Anime Detail
        </p>

        <h1 className="mt-3 text-2xl font-black text-white md:text-4xl">
          {data.title}
        </h1>
      </header>

      {/* TOP */}
      <section className="grid gap-5 xl:grid-cols-[300px_1fr]">

        {/* POSTER */}
        <figure className="border border-zinc-800 bg-[#111114] shadow-[4px_4px_0px_#000] overflow-hidden">
          <img
            src={data.poster}
            alt={data.title}
            className="h-full w-full object-cover aspect-2/3"
          />
        </figure>

        {/* DETAIL */}
        <section className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">

          <div className="grid gap-3 sm:grid-cols-2">

            {[
              ["Japanese", data.japanese],
              ["Score", data.score],
              ["Producer", data.producers],
              ["Type", data.type],
              ["Status", data.status],
              ["Episodes", data.episodes],
              ["Duration", data.duration],
              ["Aired", data.aired],
            ].map(([label, value], i) => (
              <article
                key={i}
                className="border border-zinc-800 bg-[#18181b] p-3"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                  {label}
                </p>
                <h2 className="mt-2 text-sm font-bold text-zinc-100">
                  {value || "-"}
                </h2>
              </article>
            ))}

          </div>

          {/* STUDIOS */}
          <div className="mt-4 border border-zinc-800 bg-[#18181b] p-3">
            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Studios
            </p>
            <h2 className="mt-2 text-sm font-bold text-zinc-100">
              {data.studios || "-"}
            </h2>
          </div>

          {/* GENRE BUTTONS (🔥 EFFECT FIX HERE) */}
          <div className="mt-5">
            <h3 className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-zinc-400">
              Genres
            </h3>

            <div className="flex flex-wrap gap-2">

              {data.genreList?.map((g) => (
                <button
                  key={g.genreId}
                  onClick={() => navigate(`/genre/${g.genreId}`)}
                  className="
                    group relative overflow-hidden
                    border border-zinc-700 bg-[#18181b]
                    px-3 py-2 text-xs font-black uppercase
                    tracking-[0.15em] text-zinc-200
                    transition-all duration-200
                    hover:border-zinc-400 hover:bg-[#202024]
                  "
                >

                  {/* GRID SCAN */}
                  <div className="
                    pointer-events-none absolute inset-0 opacity-0
                    group-hover:opacity-100
                    bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]
                    bg-size-[10px_10px]
                  " />

                  {/* SWEEP LINE */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100">
                    <div className="
                      absolute left-0 top-[-120%] h-full w-full
                      bg-linier-to-b from-transparent via-white/10 to-transparent
                      animate-[scanMove_1.4s_linear_infinite]
                    " />
                  </div>

                  {g.title}
                </button>
              ))}

            </div>
          </div>

        </section>
      </section>

      {/* EPISODES (🔥 EFFECT FIX HERE) */}
      <section className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">

        <div className="mb-4 flex justify-between">
          <h2 className="text-xl font-black text-white">Episodes</h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

          {data.episodeList?.map((ep) => (
            <button
              key={ep.episodeId}
              onClick={() => navigate(`/episode/${ep.episodeId}`)}
              className="
                group relative overflow-hidden
                border border-zinc-800 bg-[#18181b]
                p-3 text-left
                transition-all duration-200
                hover:border-zinc-500 hover:bg-[#202024]
              "
            >

              {/* GRID SCAN */}
              <div className="
                pointer-events-none absolute inset-0 opacity-0
                group-hover:opacity-100
                bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]
                bg-size-[10px_10px]
              " />

              {/* SWEEP LINE */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100">
                <div className="
                  absolute left-0 top-[-120%] h-full w-full
                  bg-linear-to-b from-transparent via-white/10 to-transparent
                  animate-[scanMove_1.4s_linear_infinite]
                " />
              </div>

              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Episode
              </p>

              <h3 className="mt-2 text-lg font-black text-white">
                EP {ep.eps}
              </h3>
            </button>
          ))}

        </div>
      </section>

    </main>
  );
}

export default AnimeDetail;