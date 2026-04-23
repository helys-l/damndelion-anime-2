import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";


function Schedule() {
  const navigate = useNavigate();

  const [scheduleData, setScheduleData] = useState([]);
  const [activeDay, setActiveDay] = useState("");
  const [loading, setLoading] = useState(true);

  // 🔥 mapping hari JS → Indonesia
  const getTodayIndo = () => {
    const dayMap = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];

    return dayMap[new Date().getDay()];
  };

  // 🔥 FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "https://www.sankavollerei.com/anime/schedule"
        );

        const json = await res.json();
        const data = json.data || [];

        setScheduleData(data);

        // 🔥 AUTO SET HARI INI
        const today = getTodayIndo();
        const exist = data.find((d) => d.day === today);

        setActiveDay(exist ? today : data[0]?.day || "");
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const days = scheduleData.map((d) => d.day);

  const activeAnime =
    scheduleData.find((d) => d.day === activeDay)?.anime_list || [];

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">

        <h1 className={theme.text + " text-2xl font-bold tracking-wide"}>
          SCHEDULE
        </h1>

        {/* DAY SELECTOR */}
        <div className="flex gap-2 flex-wrap justify-center">

          {days.map((d) => {
            const isActive = d === activeDay;

            return (
              <button
                key={d}
                onClick={() => setActiveDay(d)}
                className={`
                  px-3 py-1 text-sm font-bold transition
                  ${isActive ? theme.Button : theme.card}
                  ${isActive ? "" : theme.text}
                `}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">

          {activeAnime.map((anime, i) => (
            <div
              key={i}
              onClick={() => navigate(`/anime/${anime.slug}`)}
              className="group relative overflow-hidden w-full aspect-2/3 cursor-pointer"
            >

              <div className={`${theme.card} overflow-hidden transition-all duration-300 md:group-hover:scale-105`}>

                <img
                  src={anime.poster}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />

                <div className={`
                  absolute bottom-0 left-0 w-full p-3
                  bg-[#0F1115]/90
                  text-white
                  translate-y-0 md:translate-y-full md:group-hover:translate-y-0
                  transition-all duration-300
                `}>

                  <p className="text-sm font-bold line-clamp-2">
                    {anime.title}
                  </p>

                  <p className="text-xs text-[#FFD24A]">
                    Release: {activeDay}
                  </p>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Schedule;