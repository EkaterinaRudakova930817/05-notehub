import type { Movie } from "../types/movie";
import axios from "axios";

const API_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

interface MoviesResponse {
  results: Movie[];
  total_pages: number;
}

export async function fetchMovies(
  query: string,
  page: number = 1
): Promise<MoviesResponse> {
  const response = await api.get<MoviesResponse>("/search/movie", {
    params: {
      query,
      page,
      language: "en-US",
      include_adult: false,
    },
  });

  return response.data;
}