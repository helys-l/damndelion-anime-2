const BASE_URL =
  "https://www.sankavollerei.com/anime";

// ========================================
// CORE FETCHER
// ========================================
async function fetcher(endpoint) {
  try {
    const res = await fetch(
      `${BASE_URL}${endpoint}`
    );

    if (!res.ok) {
      throw new Error(
        `HTTP Error: ${res.status}`
      );
    }

    return await res.json();
  } catch (error) {
    console.error(
      `API Error (${endpoint}):`,
      error
    );

    throw error;
  }
}

// ========================================
// HOME
// ========================================
export const getHome = () =>
  fetcher("/home");

// ========================================
// ANIME DETAIL
// ========================================
export const getAnimeDetail = (
  animeId
) => fetcher(`/anime/${animeId}`);

// ========================================
// EPISODE DETAIL
// ========================================
export const getEpisodeDetail = (
  episodeId
) => fetcher(`/episode/${episodeId}`);

// ========================================
// STREAM SERVER
// ========================================
export const getServerStream = (
  serverId
) => fetcher(`/server/${serverId}`);

// ========================================
// ONGOING ANIME
// ========================================
export const getOngoing = (
  page = 1
) =>
  fetcher(
    `/ongoing-anime?page=${page}`
  );

// ========================================
// COMPLETED ANIME
// ========================================
export const getCompletedAnime = (
  page = 1
) =>
  fetcher(
    `/complete-anime?page=${page}`
  );

// ========================================
// SCHEDULE
// ========================================
export const getSchedule = () =>
  fetcher("/schedule");

// ========================================
// ANIME LIST
// ========================================
export const getAnimeList = () =>
  fetcher("/unlimited");

// ========================================
// GENRES
// ========================================
export const getGenres = () =>
  fetcher("/genre");

// ========================================
// GENRE DETAIL
// ========================================
export const getGenreAnime = (
  genreId,
  page = 1
) =>
  fetcher(
    `/genre/${genreId}?page=${page}`
  );

// ========================================
// SEARCH
// ========================================
export const searchAnime = (
  query
) =>
  fetcher(
    `/search/${encodeURIComponent(
      query
    )}`
  );