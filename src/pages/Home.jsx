import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHome } from "../services/api";

import HomeSidebar from "../components/home/HomeSidebar";
import HomeHero from "../components/home/HomeHero";

function Home() {
  const navigate = useNavigate();

  const [ongoing, setOngoing] = useState([]);
  const [current, setCurrent] = useState(null);
  const [fade, setFade] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getHome();

        const list =
          res?.data?.ongoing?.animeList || [];

        setOngoing(list);

        if (list.length > 0) {
          setCurrent(
            list[
              Math.floor(
                Math.random() * list.length
              )
            ]
          );
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (ongoing.length === 0) return;

    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        const random =
          ongoing[
            Math.floor(
              Math.random() * ongoing.length
            )
          ];

        setCurrent(random);
        setFade(true);
      }, 250);
    }, 10000);

    return () => clearInterval(interval);
  }, [ongoing]);

  const menus = [
    {
      name: "ONGOING",
      path: "/ongoing",
    },
    {
      name: "COMPLETED",
      path: "/completed",
    },
    {
      name: "SCHEDULE",
      path: "/schedule",
    },
    {
      name: "ANIME LIST",
      path: "/list",
    },
    {
      name: "GENRE",
      path: "/genre",
    },
  ];

  return (
    <div className="min-h-[80vh] overflow-x-hidden bg-[#09090b] text-zinc-100">
      {/* GRID BG */}
      <div
        className="
          pointer-events-none
          fixed
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-position-[22px_22px]
        "
      />

      <div
        className="
          relative
          mx-auto
          max-w-360
          px-3
          py-3
          lg:grid
          lg:grid-cols-[240px_1fr]
          lg:gap-4
          lg:px-4
        "
      >
        <HomeSidebar
          menus={menus}
          navigate={navigate}
        />

        <main className="space-y-4 overflow-hidden">
          {/* TOPBAR */}
          <section
            className="
              border
              border-zinc-800
              bg-[#111114]
              px-4
              py-4
              shadow-[4px_4px_0px_#000]
            "
          >
            <div
              className="
                flex
                flex-col
                gap-4
                md:flex-row
                md:items-center
                md:justify-between
              "
            >
              <div>
                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.3em]
                    text-zinc-500
                  "
                >
                  Featured Stream
                </p>

                <h2
                  className="
                    mt-2
                    text-xl
                    font-black
                    tracking-wider
                    text-white
                    md:text-3xl
                  "
                >
                  Anime Recommendation
                </h2>
              </div>

              <div
                className="
                  flex
                  items-center
                  gap-2
                  border
                  border-zinc-800
                  bg-[#18181b]
                  px-3
                  py-2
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
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.2em]
                    text-zinc-400
                  "
                >
                  Active Server
                </span>
              </div>
            </div>
          </section>

          <HomeHero
            current={current}
            loading={loading}
            fade={fade}
            navigate={navigate}
          />
        </main>
      </div>
    </div>
  );
}

export default Home;