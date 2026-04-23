import { useState, useEffect } from "react";

function useFetch(fetchFn, params = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false; // 🔥 anti race condition

    setLoading(true);
    setError(null);

    fetchFn(...params)
      .then((res) => {
        if (!ignore) setData(res);
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, params);

  return { data, loading, error };
}

export default useFetch;