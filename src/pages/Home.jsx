import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHome } from "../services/api";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";

function Home() {
  const navigate = useNavigate();

  const [ongoing, setOngoing] = useState([]);
  const [current, setCurrent] = useState(null);
  const [fade, setFade] = useState(true);
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH DATA
  useEffect(() => {
    setLoading(true);

    getHome().then((res) => {
      const list = res?.data?.ongoing?.animeList || [];
      setOngoing(list);

      if (list.length > 0) {
        setCurrent(list[Math.floor(Math.random() * list.length)]);
      }

      setLoading(false);
    });
  }, []);

  // 🔥 AUTO CHANGE RECOMMENDATION
  useEffect(() => {
    if (ongoing.length === 0) return;

    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        const random =
          ongoing[Math.floor(Math.random() * ongoing.length)];
        setCurrent(random);
        setFade(true);
      }, 300);
    }, 10000);

    return () => clearInterval(interval);
  }, [ongoing]);

  return (
    <div className="w-full h-full flex justify-center items-center perspective">
      <div className="w-full md:w-1/2 h-9/10 flex flex-col gap-4 card-3d">

        {/* 🔥 RECOMMENDATION */}
        <div
          onClick={() => current && navigate(`/anime/${current.animeId}`)}
          className={`
            menu-btn h-7/11 flex justify-center items-center gap-4 px-2 md:px-4 py-2 font-bold
            transition-all duration-300
            ${theme.card}
            ${theme.text}
          `}
        >
          {loading ? (
            <div className="w-full h-full flex justify-center items-center">
              <Loading />
            </div>
          ) : (
            current && (
              <div
                className={`
                  w-full h-full flex justify-center items-center gap-4
                  transition-all duration-300
                  ${fade ? "opacity-100" : "opacity-0"}
                `}
              >
                {/* POSTER */}
                <div className="w-1/3 aspect-2/3 bg-white dark:bg-white/10">
                  <img
                    src={current.poster}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* INFO */}
                <div className="w-2/3">
                  <h3 className="text-sm md:text-2xl font-extrabold">
                    RECOMMENDATION ANIME
                  </h3>

                  <p className="pt-5 text-xs md:text-sm">
                    title: {current.title}
                  </p>

                  <p className="text-xs md:text-sm">
                    episode: {current.episodes}
                  </p>

                  <p className="text-xs md:text-sm">
                    release: {current.releaseDay}
                  </p>
                </div>

                <div className="w-1/10"></div>
              </div>
            )
          )}
        </div>

        {/* MENU */}
        <div className="h-2/11 flex gap-4">
          <div className="w-1/15"></div>

          <button
            onClick={() => navigate("/completed")}
            className={`menu-btn h-full w-1/3 text-sm md:text-2xl font-extrabold flex items-start justify-start p-3 ${theme.card} ${theme.text}`}
          >
            Completed
          </button>

          <button
            onClick={() => navigate("/ongoing")}
            className={`menu-btn h-full w-1/3 text-sm md:text-2xl font-extrabold flex items-start justify-start p-3 ${theme.card} ${theme.text}`}
          >
            Ongoing
          </button>

          <button
            onClick={() => navigate("/schedule")}
            className={`menu-btn h-full w-1/3 text-sm md:text-2xl font-extrabold flex items-start justify-start p-3 ${theme.card} ${theme.text}`}
          >
            Schedule
          </button>
        </div>

        {/* BOTTOM */}
        <div className="h-2/11 flex gap-1">
          <button
            onClick={() => navigate("/list")}
            className={`menu-btn h-full w-1/2 text-sm md:text-2xl font-extrabold flex items-start justify-start p-3 ${theme.Button}`}
          >
            Anime list
          </button>

          <button
            onClick={() => navigate("/genre")}
            className={`menu-btn h-full w-1/2 text-sm md:text-2xl font-extrabold flex items-start justify-start p-3 ${theme.Button}`}
          >
            Genre
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;