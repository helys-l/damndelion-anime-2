import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";


function AnimeEpisodeDetail() {
  const { episodeId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeQuality, setActiveQuality] = useState(0);
  const [activeServer, setActiveServer] = useState(null);
  const [streamUrl, setStreamUrl] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `https://www.sankavollerei.com/anime/episode/${episodeId}`
        );

        const json = await res.json();
        const result = json.data;

        setData(result);
        setStreamUrl(result.defaultStreamingUrl);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [episodeId]);

  if (loading) return <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>;
  if (!data) return <p className={theme.text}>Not Found</p>;

  const quality = data.server.qualities[activeQuality];

  const isActive = (active, current) =>
    active === current ? theme.Button : `${theme.card} ${theme.text}`;

  return (
    <div className={`w-full min-h-screen flex flex-col gap-6 ${theme.text}`}>

      {/* HEADER */}
      <div className="flex flex-col gap-2">
        <h1 className="text-xl md:text-2xl font-bold">
          {data.title}
        </h1>
        <p className="text-xs opacity-70">{data.releaseTime}</p>
      </div>

      {/* PLAYER */}
      <div className={`w-full aspect-video rounded-lg overflow-hidden ${theme.card}`}>
        <iframe
          src={streamUrl}
          className="w-full h-full"
          allowFullScreen
        />
      </div>

      {/* NAV */}
      <div className="flex justify-between items-center gap-3">

        {data.hasPrevEpisode ? (
          <button
            onClick={() =>
              navigate(`/episode/${data.prevEpisode.episodeId}`)
            }
         className={`menu-btn ${theme.Button} px-4 py-2 font-extrabold`}
          >
            Prev
          </button>
        ) : <div />}

        {data.hasNextEpisode && (
          <button
            onClick={() =>
              navigate(`/episode/${data.nextEpisode.episodeId}`)
            }
            className={`menu-btn ${theme.Button} px-4 py-2 font-extrabold`}
          >
            Next
          </button>
        )}
      </div>

      {/* QUALITY + SERVER */}
      <div className={`flex flex-col gap-2 font-bold p-4 rounded-lg ${theme.card}`}>

        <h2 className={`font-bold text-sm ${theme.text}`}>
          Quality
        </h2>

        <div className="flex flex-wrap gap-2">
          {data.server.qualities.map((q, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveQuality(i);
                setActiveServer(null);
              }}
              className={`menu-btn px-3 py-1 text-sm border transition ${isActive(
                i,
                activeQuality
              )}`}
            >
              {q.title}
            </button>
          ))}
        </div>

        {quality?.serverList?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">

            {quality.serverList.map((s) => (
              <button
                key={s.serverId}
                onClick={async () => {
                  setActiveServer(s);

                  try {
                    const res = await fetch(
                      `https://www.sankavollerei.com/anime/server/${s.serverId}`
                    );

                    const json = await res.json();
                    const embedUrl = json?.data?.url;

                    if (embedUrl) setStreamUrl(embedUrl);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                className={`menu-btn px-3 py-1 text-xs border transition ${isActive(
                  activeServer?.serverId,
                  s.serverId
                )}`}
              >
                {s.title}
              </button>
            ))}

          </div>
        )}
      </div>

      {/* INFO */}
      <div className={`grid md:grid-cols-2 gap-4 p-4 rounded-lg ${theme.card}`}>

        <div>
          <h3 className={`font-bold mb-2 ${theme.text}`}>Info</h3>

          <p className="text-sm opacity-80">Type: {data.info.type}</p>
          <p className="text-sm opacity-80">Duration: {data.info.duration}</p>
          <p className="text-sm opacity-80">Credit: {data.info.credit}</p>
        </div>

      </div>

      {/* EPISODE LIST */}
      <div className={`p-4 rounded-lg ${theme.card}`}>

        <h3 className={`font-bold mb-3 ${theme.text}`}>
          Episode List
        </h3>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 max-h-64 overflow-y-auto">

          {data.info.episodeList.map((ep) => (
            <button
              key={ep.episodeId}
              onClick={() =>
                navigate(`/episode/${ep.episodeId}`)
              }
              className={`menu-btn ${theme.Button} text-xs font-extrabold px-2 py-2`}
            >
              EP {ep.eps}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AnimeEpisodeDetail;