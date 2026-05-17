import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { getGenres } from "../services/api";

function Genre() {
  const navigate = useNavigate();

  const [genreList, setGenreList] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getGenres();

        setGenreList(
          res?.data?.genreList || []
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="flex flex-col gap-5">
      {/* TOPBAR */}
      <section
        className="
          border
          border-zinc-800
          bg-[#111114]
          px-4
          py-4
          shadow-[4px_4px_0px_#000]
          sm:px-5
        "
      >
        <div
          className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <div>
            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.35em]
                text-zinc-500
              "
            >
              Anime Categories
            </p>

            <h1
              className="
                mt-2
                text-2xl
                font-black
                tracking-[0.08em]
                text-white
                sm:text-3xl
              "
            >
              GENRE
            </h1>
          </div>

          <div
            className="
              flex
              items-center
              gap-3
              border
              border-zinc-800
              bg-[#18181b]
              px-4
              py-3
            "
          >
            <span
              className="
                h-2
                w-2
                animate-pulse
                bg-zinc-300
              "
            />

            <span
              className="
                text-[11px]
                font-bold
                uppercase
                tracking-[0.25em]
                text-zinc-400
              "
            >
              {genreList.length} Genres
            </span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      {loading ? (
        <div
          className="
            flex
            min-h-[60vh]
            items-center
            justify-center
            border
            border-zinc-800
            bg-[#111114]
          "
        >
          <Loading />
        </div>
      ) : (
        <section
          className="
            grid
            grid-cols-2
            gap-3
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-5
            xl:grid-cols-6
          "
        >
          {genreList.map((g) => (
            <button
              key={g.genreId}
              onClick={() =>
                navigate(`/genre/${g.genreId}`)
              }
              className="
                group
                relative
                overflow-hidden
                border
                border-zinc-800
                bg-[#111114]
                p-4
                text-left
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-zinc-600
                hover:bg-[#18181b]
              "
            >
              {/* PIXEL LINE */}
              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-full
                  w-0.75
                  bg-zinc-700
                  transition-all
                  duration-300
                  group-hover:bg-zinc-200
                "
              />

              {/* GRID EFFECT */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  transition-opacity
                  duration-300
                  group-hover:opacity-[0.04]
                  bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
                  bg-size-[10px_10px]
                "
              />

              <div className="relative z-10">
                {/* LABEL */}
                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.3em]
                    text-zinc-500
                  "
                >
                  Genre
                </p>

                {/* TITLE */}
                <div className="mt-3">
                  <h2
                    className="
                      line-clamp-2
                      text-sm
                      font-black
                      leading-snug
                      tracking-wider
                      text-white
                      sm:text-base
                    "
                  >
                    {g.title}
                  </h2>
                </div>

                {/* FOOTER */}
                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >
                  <span
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.25em]
                      text-zinc-600
                    "
                  >
                    Explore
                  </span>

                  <span
                    className="
                      h-2
                      w-2
                      bg-zinc-700
                      transition-all
                      duration-300
                      group-hover:bg-zinc-200
                    "
                  />
                </div>
              </div>
            </button>
          ))}
        </section>
      )}
    </main>
  );
}

export default Genre;