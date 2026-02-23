"use client";

import { useQuery } from "@tanstack/react-query";
import { moviesApi } from "@/features/movies/api/queries";
import { Movie, TMDBResponse, TVShow } from "@/features/movies/types";

export function useDiscoverMovies(params: {
  page?: number;
  genre?: number | null;
  sortBy?: string;
}) {
  return useQuery({
    queryKey: ["discover-movies", params],
    queryFn: () =>
      moviesApi.discoverMovies({
        page: params.page,
        genre: params.genre ?? undefined,
        sortBy: params.sortBy,
      }),
    select: (response: TMDBResponse<Movie>) => response,
  });
}

export function useDiscoverTVShows(params: {
  page?: number;
  genre?: number | null;
  sortBy?: string;
}) {
  return useQuery({
    queryKey: ["discover-tv", params],
    queryFn: () =>
      moviesApi.discoverTVShows({
        page: params.page,
        genre: params.genre ?? undefined,
        sortBy: params.sortBy,
      }),
    select: (response: TMDBResponse<TVShow>) => response,
  });
}

export function useSearchMovies(query: string) {
  return useQuery({
    queryKey: ["search-movies", query],
    queryFn: () => moviesApi.searchMovies(query),
    enabled: query.trim().length > 0,
  });
}

export function useSearchTV(query: string) {
  return useQuery({
    queryKey: ["search-tv", query],
    queryFn: () => moviesApi.searchTVShows(query),
    enabled: query.trim().length > 0,
  });
}

export function useMovieGenres() {
  return useQuery({
    queryKey: ["movie-genres"],
    queryFn: () => moviesApi.getMovieGenres().then((res) => res.genres),
  });
}

export function useTVGenres() {
  return useQuery({
    queryKey: ["tv-genres"],
    queryFn: () => moviesApi.getTVGenres().then((res) => res.genres),
  });
}
