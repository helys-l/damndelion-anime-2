import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";

// API
import {
  getEpisodeDetail,
  getServerStream,
} from "../services/api";

function AnimeEpisodeDetail() {
  const { episodeId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeQuality, setActiveQuality] = useState(0);
  const [activeServer, setActiveServer] = useState(null);
  const [streamUrl, setStreamUrl] = useState(null);

  // 🔥 NEW STATE (UI ONLY)
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getEpisodeDetail(episodeId);
        const result = res?.data;

        setData(result);
        setStreamUrl(result?.defaultStreamingUrl || "");
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [episodeId]);

  const handleChangeServer = async (server) => {
    try {
      setActiveServer(server);

      // 🔥 start loading UI only
      setIsSwitching(true);

      const res = await getServerStream(server.serverId);

      const embedUrl = res?.data?.url;
      if (embedUrl) setStreamUrl(embedUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => {
        setIsSwitching(false);
      }, 500);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
        <Loading />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-zinc-400">
        Episode not found
      </div>
    );
  }

  const quality = data?.server?.qualities?.[activeQuality];

  return (
    <main className="mx-auto flex w-full max-w-350 flex-col gap-4 px-3 py-4 text-zinc-100 md:px-4">

      {/* HEADER */}
      <header className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          Now Watching
        </p>

        <h1 className="mt-2 text-xl font-black md:text-3xl">
          {data.title}
        </h1>
      </header>

      {/* PLAYER + CONTROL */}
      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">

        {/* LEFT CONTROL */}
        <div className="border border-zinc-800 bg-[#111114] p-4 shadow-[4px_4px_0px_#000]">

          {/* QUALITY */}
          <div>
            <h2 className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-zinc-500">
              Select Quality
            </h2>

            <div className="flex flex-wrap gap-2">
              {data.server.qualities.map((q, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveQuality(i);
                    setActiveServer(null);
                  }}
                  className={`
                    group relative overflow-hidden border px-4 py-2 text-xs font-black uppercase tracking-[0.15em] transition-all
                    ${
                      activeQuality === i
                        ? "border-zinc-200 bg-zinc-100 text-black"
                        : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600 hover:bg-[#202024]"
                    }
                  `}
                >
                  {q.title}
                </button>
              ))}
            </div>
          </div>

          {/* SERVER */}
          {quality?.serverList?.length > 0 && (
            <div className="mt-4">
              <h2 className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-zinc-500">
                Streaming Server
              </h2>

              <div className="flex flex-wrap gap-2">
                {quality.serverList.map((server) => (
                  <button
                    key={server.serverId}
                    onClick={() => handleChangeServer(server)}
                    className={`
                      group relative overflow-hidden border px-4 py-2 text-xs font-black uppercase tracking-[0.15em] transition-all
                      ${
                        activeServer?.serverId === server.serverId
                          ? "border-zinc-200 bg-zinc-100 text-black"
                          : "border-zinc-800 bg-[#18181b] text-zinc-300 hover:border-zinc-600 hover:bg-[#202024]"
                      }
                    `}
                  >
                    {server.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PLAYER */}
        <section className="border border-zinc-800 bg-[#111114] p-2 shadow-[4px_4px_0px_#000] relative overflow-hidden">

          <div className="aspect-video w-full overflow-hidden border border-zinc-800 bg-black relative">

{streamUrl ? (
  <iframe
    src={streamUrl}
    title={data.title}
    className={`h-full w-full transition-all duration-300 ${
      isSwitching ? "opacity-0 scale-[0.99]" : "opacity-100 scale-100"
    }`}
    allowFullScreen
  />
) : (
  <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
    No stream available
  </div>
)}

            {/* 🔥 LOADING OVERLAY */}
            {isSwitching && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-500 border-t-white" />
                  <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-300">
                    Switching Server...
                  </p>
                </div>
              </div>
            )}

          </div>
        </section>
      </section>

      {/* NAVIGATION */}
      <section className="grid grid-cols-2 gap-3">

        {data.hasPrevEpisode ? (
          <button
            onClick={() =>
              navigate(`/episode/${data.prevEpisode.episodeId}`)
            }
            className="border border-zinc-800 bg-[#18181b] px-4 py-3 text-sm font-black uppercase tracking-[0.15em] hover:bg-[#202024]"
          >
            ← Prev Episode
          </button>
        ) : <div />}

        {data.hasNextEpisode && (
          <button
            onClick={() =>
              navigate(`/episode/${data.nextEpisode.episodeId}`)
            }
            className="border border-zinc-800 bg-[#18181b] px-4 py-3 text-sm font-black uppercase tracking-[0.15em] hover:bg-[#202024]"
          >
            Next Episode →
          </button>
        )}
      </section>

      {/* INFO */}
      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">

        <article className="border border-zinc-800 bg-[#111114] p-4">
          <h3 className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-zinc-500">
            Episode Info
          </h3>

          <div className="space-y-3">
            <div>Type: {data.info.type}</div>
            <div>Duration: {data.info.duration}</div>
            <div>Credit: {data.info.credit}</div>
          </div>
        </article>

        <article className="border border-zinc-800 bg-[#111114] p-4">
          <h3 className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-zinc-500">
            Episode List
          </h3>

          <div className="grid max-h-90 grid-cols-3 gap-2 overflow-y-auto">

            {data.info.episodeList.map((ep) => (
              <button
                key={ep.episodeId}
                onClick={() => navigate(`/episode/${ep.episodeId}`)}
                className={`
                  border px-3 py-3 text-xs font-black uppercase
                  ${
                    ep.episodeId === episodeId
                      ? "bg-white text-black"
                      : "bg-[#18181b] text-zinc-300 hover:bg-[#202024]"
                  }
                `}
              >
                EP {ep.eps}
              </button>
            ))}

          </div>
        </article>
      </section>

    </main>
  );
}

export default AnimeEpisodeDetail;