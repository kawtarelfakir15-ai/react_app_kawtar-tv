const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "cd80b992d8716b5cfc96efe94c94a400";

export const IMG_URL = "https://image.tmdb.org/t/p/w500";
export const BIG_IMG_URL = "https://image.tmdb.org/t/p/w780";

export async function getPopularMovies(page = 1) {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=${page}`
  );

  if (!response.ok) {
    throw new Error(`Erreur API: ${response.status}`);
  }

  const data = await response.json();
  return data.results; 
}

export async function getMovieById(id) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=fr-FR`
  );

  if (!response.ok) {
    throw new Error(`Erreur API: ${response.status}`);
  }

  return await response.json(); 
}