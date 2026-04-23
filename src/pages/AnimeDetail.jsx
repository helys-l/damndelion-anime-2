import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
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

        const res = await fetch(
          `https://www.sankavollerei.com/anime/anime/${id}`
        );
        const json = await res.json();

        setData(json.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>;
  if (!data) return <p className={theme.text}>No Data</p>;

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* TITLE */}
      <h1 className={`text-2xl font-bold ${theme.text}`}>
        {data.title}
      </h1>

      {/* TOP */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* POSTER */}
        <div className={`h-9/10 aspect-2/3 ${theme.card}`}>
          <img
            src={data.poster}
            className="w-full h-full object-cover"
          />
        </div>

        {/* DETAIL */}
        <div className={`flex-1 p-4 flex flex-col gap-2 ${theme.card} ${theme.text}`}>

          <p><span className="font-bold">Japanese:</span> {data.japanese}</p>
          <p><span className="font-bold">Score:</span> {data.score}</p>
          <p><span className="font-bold">Producer:</span> {data.producers || "-"}</p>
          <p><span className="font-bold">Type:</span> {data.type}</p>
          <p><span className="font-bold">Status:</span> {data.status}</p>
          <p><span className="font-bold">Episodes:</span> {data.episodes}</p>
          <p><span className="font-bold">Duration:</span> {data.duration}</p>
          <p><span className="font-bold">Aired:</span> {data.aired}</p>
          <p><span className="font-bold">Studios:</span> {data.studios}</p>

          {/* GENRE */}
          <div className="flex gap-2 flex-wrap pt-2">
            {data.genreList.map((g) => (
              <div
                key={g.genreId}
                onClick={() => navigate(`/genre/${g.genreId}`)}
                className={`${theme.Button} text-sm font-extrabold px-3 menu-btn py-1`}
              >
                {g.title}
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* EPISODES */}
      <div className="flex flex-col gap-3">

        <h2 className={`text-xl font-bold ${theme.text}`}>
          EPISODES
        </h2>

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">

          {data.episodeList.map((ep) => (
            <button
              key={ep.episodeId}
              onClick={() => navigate(`/episode/${ep.episodeId}`)}
              className={`
                ${theme.Button}
                font-extrabold
                h-16
                flex items-start justify-start
                p-3
                transition
                menu-btn
              `}
            >
              EP {ep.eps}
            </button>
          ))}

        </div>
      </div>

    </div>
  );
}

export default AnimeDetail;