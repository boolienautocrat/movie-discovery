import axios from 'axios';

const API_KEY = '46f8de34c830c8117c22eb0e787a35d8';
const BASE_URL = 'https://api.themoviedb.org/3';

export async function fetchTrendingMovies() {
  const response = await axios.get(`${BASE_URL}/trending/movie/day`, {
    params: { api_key: API_KEY },
  });
  return response.data.results;
}

export async function fetchMovieById(movieId) {
  const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
    params: { api_key: API_KEY },
  });
  return response.data;
}

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w342';
