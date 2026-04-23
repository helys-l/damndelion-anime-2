import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../theme/theme";
import Loading from "../components/Loading";


function Genre() {
  const navigate = useNavigate();

  const [genreList, setGenreList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          "https://www.sankavollerei.com/anime/genre"
        );
        const json = await res.json();

        setGenreList(json.data.genreList);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full h-full flex flex-col gap-6">

      {/* TITLE */}
      <h1 className={theme.text + " text-2xl font-bold tracking-wide"}>
        GENRE
      </h1>

      {/* GRID */}
      {loading ? (
        <div className="w-full min-h-screen flex justify-center items-center"><Loading></Loading></div>
      ) : (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">

          {genreList.map((g) => (
            <button
              key={g.genreId}
              onClick={() => navigate(`/genre/${g.genreId}`)}
              className={`
                h-20 font-extrabold flex items-start justify-start p-3
                transition-all duration-200 hover:scale-105
                ${theme.Button}
              `}
            >
              {g.title}
            </button>
          ))}

        </div>
      )}

    </div>
  );
}

export default Genre;