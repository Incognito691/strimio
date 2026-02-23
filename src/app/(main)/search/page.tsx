"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search as SearchIcon, Film, Tv, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  MovieCard,
  MovieSummary,
} from "@/features/movies/components/movie-card";
import {
  useSearchMovies,
  useSearchTV,
} from "@/features/movies/hooks/use-movies";
import { moviesApi } from "@/features/movies/api/queries";
import { getImageUrl } from "@/lib/utils";
import { MoviesLoader } from "@/features/movies/components/movies-loader";

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<"all" | "movies" | "tv">("all");
  const [trendingMovies, setTrendingMovies] = useState<unknown[]>([]);

  const movieQuery = useSearchMovies(query);
  const tvQuery = useSearchTV(query);

  // Load trending movies for background marquee
  useEffect(() => {
    const loadTrending = async () => {
      try {
        const data = await moviesApi.getTrendingMovies();
        setTrendingMovies(data.results.slice(0, 20));
      } catch (error) {
        console.error("Failed to load trending movies:", error);
      }
    };
    loadTrending();
  }, []);

  useEffect(() => {
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/search");
    }
  }, [query, router]);

  const movieResults = useMemo<MovieSummary[]>(() => {
    return (
      movieQuery.data?.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        posterPath: movie.poster_path
          ? getImageUrl(movie.poster_path, "w500")
          : null,
        backdropPath: movie.backdrop_path
          ? getImageUrl(movie.backdrop_path, "w500")
          : null,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
        voteCount: movie.vote_count,
        popularity: movie.popularity,
        isAdult: movie.adult,
        genreIds: movie.genre_ids,
      })) ?? []
    );
  }, [movieQuery.data]);

  const tvResults = useMemo<MovieSummary[]>(() => {
    return (
      tvQuery.data?.results.map((show) => ({
        id: show.id,
        title: show.name,
        overview: show.overview,
        posterPath: show.poster_path
          ? getImageUrl(show.poster_path, "w500")
          : null,
        backdropPath: show.backdrop_path
          ? getImageUrl(show.backdrop_path, "w500")
          : null,
        releaseDate: show.first_air_date,
        voteAverage: show.vote_average,
        voteCount: show.vote_count,
        popularity: show.popularity,
        genreIds: show.genre_ids,
      })) ?? []
    );
  }, [tvQuery.data]);

  const isLoading = movieQuery.isFetching || tvQuery.isFetching;
  const totalResults = movieResults.length + tvResults.length;

  const displayResults = useMemo(() => {
    if (activeTab === "movies") return movieResults;
    if (activeTab === "tv") return tvResults;
    return [...movieResults, ...tvResults];
  }, [activeTab, movieResults, tvResults]);

  const clearSearch = () => {
    setQuery("");
    router.push("/search");
  };

  // Split trending movies into two rows for different directions
  const row1Movies = trendingMovies.slice(0, 10);
  const row2Movies = trendingMovies.slice(10, 20);

  return (
    <div className="min-h-screen bg-[#0a0414]">
      {/* Hero Section with Background Marquee */}
      <div className="relative h-[400px] overflow-hidden">
        {/* Background Marquee - Row 1 (Left to Right) */}
        <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden">
          <div className="flex gap-4 animate-marquee hover:pause-marquee">
            {[...row1Movies, ...row1Movies].map((movie, index) => (
              <div
                key={`row1-${index}`}
                className="relative flex-shrink-0 w-[200px] h-[280px] rounded-xl overflow-hidden opacity-40"
              >
                {movie.poster_path && (
                  <Image
                    src={getImageUrl(movie.poster_path, "w500")}
                    alt={movie.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Background Marquee - Row 2 (Right to Left) */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden">
          <div className="flex gap-4 animate-marquee-reverse hover:pause-marquee">
            {[...row2Movies, ...row2Movies].map((movie, index) => (
              <div
                key={`row2-${index}`}
                className="relative flex-shrink-0 w-[200px] h-[280px] rounded-xl overflow-hidden opacity-40"
              >
                {movie.poster_path && (
                  <Image
                    src={getImageUrl(movie.poster_path, "w500")}
                    alt={movie.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#0a0414]/60 via-[#0a0414]/80 to-[#0a0414]" />

        {/* Search Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-outfit text-4xl md:text-5xl font-bold text-white mb-8 text-center"
          >
            Search Movies & TV Shows
          </motion.h1>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative w-full max-w-2xl"
          >
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-purple-400" />
            <input
              type="text"
              placeholder="Search movies, TV shows..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-14 pl-14 pr-14 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 focus:border-purple-500/50 focus:bg-white/15 text-white placeholder:text-gray-400 transition-all outline-none shadow-2xl"
              autoFocus
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              >
                <X className="h-4 w-4 text-gray-400" />
              </button>
            )}
          </motion.div>

          {/* Results Count */}
          {query && !isLoading && totalResults > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center text-sm text-gray-400 mt-4"
            >
              Found <span className="text-purple-400 font-semibold">{totalResults}</span> result{totalResults !== 1 ? "s" : ""}
            </motion.p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-12">
        {/* Loading State */}
        {isLoading && query && (
          <div className="flex items-center justify-center py-32">
            <MoviesLoader />
          </div>
        )}

        {/* Results */}
        {!isLoading && query && totalResults > 0 && (
          <div className="space-y-8">
            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-3">
              <motion.button
                onClick={() => setActiveTab("all")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  activeTab === "all"
                    ? "bg-linear-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                All ({totalResults})
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("movies")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  activeTab === "movies"
                    ? "bg-linear-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                <Film className="h-4 w-4" />
                Movies ({movieResults.length})
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("tv")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  activeTab === "tv"
                    ? "bg-linear-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                <Tv className="h-4 w-4" />
                TV Shows ({tvResults.length})
              </motion.button>
            </div>

            {/* Results Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
              >
                {displayResults.map((item, index) => (
                  <motion.div
                    key={`${activeTab}-${item.id}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                  >
                    <MovieCard
                      movie={item}
                      index={index}
                      type={activeTab === "tv" || (activeTab === "all" && index >= movieResults.length) ? "tv" : "movie"}
                      href={activeTab === "tv" || (activeTab === "all" && index >= movieResults.length) ? `/tv/${item.id}` : `/movie/${item.id}`}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* No Results */}
        {!isLoading && query && totalResults === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 space-y-6"
          >
            <div className="h-24 w-24 rounded-full bg-linear-to-br from-purple-600/20 to-fuchsia-600/20 flex items-center justify-center">
              <SearchIcon className="h-12 w-12 text-purple-400" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="font-outfit text-3xl font-bold text-white">No Results Found</h2>
              <p className="text-gray-400 max-w-md">
                We couldn&apos;t find anything matching &quot;{query}&quot;. Try different keywords or check your spelling.
              </p>
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!query && (
          <div className="py-32" />
        )}
      </div>
    </div>
  );
}
