const BASE_URL = "https://www.sankavollerei.com/anime";

// 🔥 helper biar clean + aman
async function fetcher(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Fetch error");
  }

  return res.json();
}

// ==========================
// HOME
// ==========================
export const getHome = () => {
  return fetcher(`${BASE_URL}/home`);
};
