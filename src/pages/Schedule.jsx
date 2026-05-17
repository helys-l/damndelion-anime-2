import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays } from "lucide-react";

import { getSchedule } from "../services/api";
import Loading from "../components/Loading";

function Schedule() {
  const navigate = useNavigate();

  const [scheduleData, setScheduleData] = useState([]);
  const [activeDay, setActiveDay] = useState("");
  const [loading, setLoading] = useState(true);

  // animation state (buat pergantian hari)
  const [switchAnim, setSwitchAnim] = useState(false);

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

  // FETCH
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getSchedule();
        const data = res?.data || [];

        setScheduleData(data);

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

  // HANDLE SWITCH DAY + ANIMATION
  const handleChangeDay = (day) => {
    if (day === activeDay) return;

    setSwitchAnim(true);

    setTimeout(() => {
      setActiveDay(day);
      setSwitchAnim(false);
    }, 180);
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
                Weekly Anime Release
              </p>
            </div>

            <h1 className="mt-3 text-2xl font-black tracking-[0.08em] text-white md:text-3xl">
              SCHEDULE
            </h1>
          </div>

          {/* DAY SELECTOR */}
          <nav className="flex flex-wrap gap-2">
            {days.map((d) => {
              const isActive = d === activeDay;

              return (
                <button
                  key={d}
                  onClick={() => handleChangeDay(d)}
                  className={`
                    border px-4 py-2.5 text-xs font-bold tracking-[0.15em]
                    transition-all duration-200
                    ${isActive
                      ? "border-zinc-300 bg-zinc-100 text-black"
                      : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600 hover:bg-[#1d1d21]"
                    }
                  `}
                >
                  {d}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* CONTENT */}
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <>
          {/* ACTIVE DAY INFO */}
          <div className="mb-5 flex items-center gap-3 border border-zinc-800 bg-[#111114] px-4 py-3 shadow-[4px_4px_0px_#000]">
            <CalendarDays size={18} className="text-zinc-400" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                Active Schedule
              </p>

              <h2 className="mt-1 text-sm font-bold tracking-[0.15em] text-white">
                {activeDay}
              </h2>
            </div>
          </div>

          {/* GRID */}
          <div
            className={`
              grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
              transition-all duration-200
              ${switchAnim ? "opacity-0 blur-sm translate-y-2" : "opacity-100 blur-0 translate-y-0"}
            `}
          >
            {activeAnime.map((anime, i) => (
              <article
                key={i}
                onClick={() => navigate(`/anime/${anime.slug}`)}
                className="
                  group relative cursor-pointer overflow-hidden
                  border border-zinc-800 bg-[#111114]
                  shadow-[4px_4px_0px_#000]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-zinc-500
                "
              >

                {/* 🔥 GRID SCAN HOVER LAYER */}
                <div
                  className="
                    pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                    transition-opacity duration-300
                    bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]
                    bg-size-[14px_14px]
                  "
                />

                {/* SCAN SWEEP LINE */}
                <div
                  className="
                    pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                  "
                >
                  <div
                    className="
                      absolute left-0 top-[-120%] h-full w-full
                      bg-linier-to-b from-transparent via-cyan-400/10 to-transparent
                      animate-[scanMove_1.6s_linear_infinite]
                    "
                  />
                </div>

                {/* IMAGE */}
                <figure className="relative aspect-3/4 overflow-hidden bg-black">
                  <img
                    src={anime.poster}
                    alt={anime.title}
                    loading="lazy"
                    className="
                      h-full w-full object-cover
                      transition-transform duration-500
                      group-hover:scale-[1.06]
                    "
                  />

                  <div className="absolute inset-0 bg-linier-to-t from-black via-black/10 to-transparent" />

                  {/* subtle scanline */}
                  <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.9)_50%)] bg-size-[100%_4px]" />
                </figure>

                {/* INFO */}
                <div className="p-3">
                  <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-snug text-white">
                    {anime.title}
                  </h3>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Release
                    </span>

                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-300">
                      {activeDay}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY */}
          {activeAnime.length === 0 && (
            <div className="flex min-h-75 items-center justify-center border border-zinc-800 bg-[#111114] shadow-[4px_4px_0px_#000]">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                No Anime Schedule
              </p>
            </div>
          )}
        </>
      )}


    </section>
  );
}

export default Schedule;