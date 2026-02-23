import { apiClient } from "@/lib/api-client";
import {
  Movie,
  TMDBResponse,
  TVShow,
  MovieDetails,
  TVShowDetails,
  Season,
  Episode,
  SearchResult,
} from "@/features/movies/types";

const defaultParams = {
  language: "en-US",
};

export const moviesApi = {
  getTrendingMovies: () =>
    apiClient.get<TMDBResponse<Movie>>("/trending/movie/week", {
      params: defaultParams,
    }),
  getPopularMovies: (page = 1) =>
    apiClient.get<TMDBResponse<Movie>>("/movie/popular", {
      params: { ...defaultParams, page },
    }),
  getTopRatedMovies: (page = 1) =>
    apiClient.get<TMDBResponse<Movie>>("/movie/top_rated", {
      params: { ...defaultParams, page },
    }),
  getNowPlayingMovies: () =>
    apiClient.get<TMDBResponse<Movie>>("/movie/now_playing", {
      params: defaultParams,
    }),
  getUpcomingMovies: () =>
    apiClient.get<TMDBResponse<Movie>>("/movie/upcoming", {
      params: defaultParams,
    }),
  getMovieDetails: (id: number) =>
    apiClient.get<MovieDetails>(`/movie/${id}`, {
      params: {
        ...defaultParams,
        append_to_response: "credits,videos,similar,images",
        include_image_language: "en,null",
      },
    }),
  getTrendingTVShows: () =>
    apiClient.get<TMDBResponse<TVShow>>("/trending/tv/week", {
      params: defaultParams,
    }),
  getPopularTVShows: (page = 1) =>
    apiClient.get<TMDBResponse<TVShow>>("/tv/popular", {
      params: { ...defaultParams, page },
    }),
  getTopRatedTVShows: (page = 1) =>
    apiClient.get<TMDBResponse<TVShow>>("/tv/top_rated", {
      params: { ...defaultParams, page },
    }),
  getAiringTodayTVShows: () =>
    apiClient.get<TMDBResponse<TVShow>>("/tv/airing_today", {
      params: defaultParams,
    }),
  getTVShowDetails: (id: number) =>
    apiClient.get<TVShowDetails>(`/tv/${id}`, {
      params: {
        ...defaultParams,
        append_to_response: "credits,videos,similar",
      },
    }),
  getTVShowDetailsExtended: (id: number) =>
    apiClient.get<TVShowDetails>(`/tv/${id}`, {
      params: {
        ...defaultParams,
        append_to_response: "credits,videos,similar,images,content_ratings",
        include_image_language: "en,null",
      },
    }),
  getSeasonDetails: (tvId: number, seasonNumber: number) =>
    apiClient.get<Season>(`/tv/${tvId}/season/${seasonNumber}`, {
      params: defaultParams,
    }),
  getSeasonDetailsWithCredits: (tvId: number, seasonNumber: number) =>
    apiClient.get<Season>(`/tv/${tvId}/season/${seasonNumber}`, {
      params: {
        ...defaultParams,
        append_to_response: "credits",
      },
    }),
  getEpisodeDetails: (
    tvId: number,
    seasonNumber: number,
    episodeNumber: number
  ) =>
    apiClient.get<Episode>(
      `/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}`,
      {
        params: defaultParams,
      }
    ),
  discoverMovies: ({
    page = 1,
    genre,
    sortBy = "popularity.desc",
    language,
  }: {
    page?: number;
    genre?: number;
    sortBy?: string;
    language?: string;
  }) =>
    apiClient.get<TMDBResponse<Movie>>("/discover/movie", {
      params: {
        ...defaultParams,
        page,
        sort_by: sortBy,
        with_genres: genre,
        with_original_language: language,
        "primary_release_date.lte": new Date().toISOString().split("T")[0], // Only released movies
        "vote_count.gte": sortBy.includes("vote_average") ? 100 : undefined, // Min votes for rating sort
      },
    }),
  discoverTVShows: ({
    page = 1,
    genre,
    sortBy = "popularity.desc",
    language,
  }: {
    page?: number;
    genre?: number;
    sortBy?: string;
    language?: string;
  }) =>
    apiClient.get<TMDBResponse<TVShow>>("/discover/tv", {
      params: {
        ...defaultParams,
        page,
        sort_by: sortBy,
        with_genres: genre,
        with_original_language: language,
        "first_air_date.lte": new Date().toISOString().split("T")[0], // Only aired shows
        "vote_count.gte": sortBy.includes("vote_average") ? 100 : undefined, // Min votes for rating sort
      },
    }),
  getMovieGenres: () =>
    apiClient.get<{ genres: { id: number; name: string }[] }>(
      "/genre/movie/list",
      { params: defaultParams }
    ),
  getTVGenres: () =>
    apiClient.get<{ genres: { id: number; name: string }[] }>(
      "/genre/tv/list",
      {
        params: defaultParams,
      }
    ),
  discoverByGenre: ({
    type = "movie",
    genreId,
    page = 1,
    sortBy = "popularity.desc",
  }: {
    type?: "movie" | "tv";
    genreId: number;
    page?: number;
    sortBy?: string;
  }) =>
    type === "movie"
      ? apiClient.get<TMDBResponse<Movie>>("/discover/movie", {
          params: {
            ...defaultParams,
            page,
            sort_by: sortBy,
            with_genres: genreId,
          },
        })
      : apiClient.get<TMDBResponse<TVShow>>("/discover/tv", {
          params: {
            ...defaultParams,
            page,
            sort_by: sortBy,
            with_genres: genreId,
          },
        }),
  searchMovies: (query: string, page = 1) =>
    apiClient.get<TMDBResponse<Movie>>("/search/movie", {
      params: { ...defaultParams, query, page, include_adult: false },
    }),
  searchTVShows: (query: string, page = 1) =>
    apiClient.get<TMDBResponse<TVShow>>("/search/tv", {
      params: { ...defaultParams, query, page, include_adult: false },
    }),
  searchMulti: (query: string, page = 1) =>
    apiClient.get<TMDBResponse<SearchResult>>("/search/multi", {
      params: { ...defaultParams, query, page, include_adult: false },
    }),
  getMovieVideos: (id: number) =>
    apiClient.get<{ results: { id: string; key: string; name: string; site: string; type: string; official: boolean }[] }>(`/movie/${id}/videos`, {
      params: defaultParams,
    }),
  getTVVideos: (id: number) =>
    apiClient.get<{ results: { id: string; key: string; name: string; site: string; type: string; official: boolean }[] }>(`/tv/${id}/videos`, {
      params: defaultParams,
    }),
};
