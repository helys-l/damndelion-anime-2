import Loading from "../Loading";

function HomeHero({
  current,
  loading,
  fade,
  navigate,
}) {
  return (
    <article
      onClick={() =>
        current &&
        navigate(`/anime/${current.animeId}`)
      }
      className="
        group
        relative
        cursor-pointer
        overflow-hidden
        border
        border-zinc-800
        bg-[#111114]
        p-3
        shadow-[4px_4px_0px_#000]
        transition-all
        duration-300
        hover:border-zinc-600
      "
    >
      {/* 🔲 GRID SCAN HOVER EFFECT */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            inset-0
            bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]
            bg-size-[18px_18px]
          "
        />

        {/* moving scan light */}
        <div
          className="
            absolute
            inset-0
            animate-[scanMove_2.5s_linear_infinite]
            bg-linier-to-b
            from-transparent
            via-white/10
            to-transparent
          "
        />
      </div>

      {loading ? (
        <div className="flex h-100 items-center justify-center">
          <Loading />
        </div>
      ) : (
        current && (
          <div
            className={`
              relative
              grid
              gap-4
              overflow-hidden
              xl:grid-cols-[280px_1fr]
              transition-all
              duration-300
              ${
                fade ? "opacity-100" : "opacity-0"
              }
            `}
          >
            {/* POSTER */}
            <figure
              className="
                relative
                aspect-3/4
                overflow-hidden
                border
                border-zinc-800
                bg-black
              "
            >
              <img
                src={current.poster}
                alt={current.title}
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-[1.03]
                "
              />

              <div className="absolute inset-0 bg-linier-to-t from-black via-black/20 to-transparent" />
            </figure>

            {/* INFO */}
            <div className="min-w-0">
              <header className="overflow-hidden border border-zinc-800 bg-[#18181b] p-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                  Now Playing
                </p>

                <h1 className="marquee-track mt-3 line-clamp-2 text-2xl font-black leading-tight text-white md:text-4xl">
                  {current.title}
                </h1>
              </header>

              {/* STATS */}
              <section className="mt-4 grid grid-cols-2 gap-3">
                <article className="border border-zinc-800 bg-[#18181b] p-4">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    Episodes
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-white">
                    {current.episodes}
                  </h3>
                </article>

                <article className="border border-zinc-800 bg-[#18181b] p-4">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    Release
                  </p>
                  <h3 className="mt-2 text-lg font-black text-white">
                    {current.releaseDay}
                  </h3>
                </article>
              </section>

              {/* BUTTON */}
              <footer className="mt-4">
                <button
                  className="
                    relative
                    w-full
                    overflow-hidden
                    border
                    border-zinc-700
                    bg-zinc-100
                    px-5
                    py-3
                    text-xs
                    font-black
                    uppercase
                    tracking-[0.25em]
                    text-black
                    transition-all
                    duration-300
                    hover:bg-white
                    md:w-fit
                  "
                >
                  {/* ✨ SHINE EFFECT */}
                  <span
                    className="
                      absolute
                      inset-0
                      -translate-x-full
                      bg-linier-to-r
                      from-transparent
                      via-white/60
                      to-transparent
                      opacity-0
                      transition-all
                      duration-700
                      group-hover:translate-x-full
                      group-hover:opacity-100
                    "
                  />

                  <span className="relative z-10">
                    Watch Now
                  </span>
                </button>
              </footer>
            </div>
          </div>
        )
      )}

      {/* CSS ANIMATION (taruh di global css juga boleh) */}
      <style>{`
        @keyframes scanMove {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `}</style>
    </article>
  );
}

export default HomeHero;