"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TVShow } from "@/features/movies/types";
import { MovieCard, MovieSummary } from "@/features/movies/components/movie-card";
import { getImageUrl } from "@/lib/utils";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TVSearchBar } from "@/features/movies/components/tv-search-bar";

interface TVGridProps {
  shows: TVShow[];
  currentPage: number;
  totalPages: number;
  selectedGenreId: number | null;
  genreName?: string | null;
  selectedLanguage?: string;
  selectedSort?: string;
}

export function TVGrid({
  shows,
  currentPage,
  totalPages,
  selectedGenreId,
  genreName,
  selectedLanguage = "",
  selectedSort = "popularity.desc",
}: TVGridProps) {
  const router = useRouter();

  const normalizedShows: MovieSummary[] = shows.map((show) => ({
    id: show.id,
    title: show.name,
    overview: show.overview,
    posterPath: show.poster_path ? getImageUrl(show.poster_path, "w500") : null,
    backdropPath: show.backdrop_path ? getImageUrl(show.backdrop_path, "w500") : null,
    releaseDate: show.first_air_date,
    voteAverage: show.vote_average,
    voteCount: show.vote_count,
    popularity: show.popularity,
    genreIds: show.genre_ids,
    isAdult: false, // TV shows don't have adult flag in TMDB
  }));

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams();
    params.set("page", page.toString());
    
    if (selectedGenreId) {
      params.set("genre", selectedGenreId.toString());
    }
    
    if (selectedLanguage) {
      params.set("lang", selectedLanguage);
    }
    
    if (selectedSort !== "popularity.desc") {
      params.set("sort", selectedSort);
    }
    
    router.push(`/tv?${params.toString()}`);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="space-y-12">
      {/* Search Bar and Section Header - Responsive Layout */}
      <ScrollReveal delay={0.1}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Section Header - Left */}
          <div className="flex items-center gap-4 order-2 md:order-1">
            <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
            <div>
              <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                {selectedGenreId && genreName ? `${genreName} TV Shows` : "All TV Shows"}
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                Page {currentPage} of {totalPages}
              </p>
            </div>
          </div>

          {/* Search Bar - Right on desktop, Top on mobile */}
          <div className="w-full md:w-auto md:max-w-md order-1 md:order-2">
            <TVSearchBar />
          </div>
        </div>
      </ScrollReveal>

      {/* TV Shows Grid - 5 columns, bigger cards */}
      <ScrollReveal delay={0.2}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {normalizedShows.map((show, index) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.02 }}
            >
              <MovieCard movie={show} index={index} type="tv" href={`/tv/${show.id}`} />
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* Pagination */}
      {totalPages > 1 && (
        <ScrollReveal delay={0.3}>
          <div className="flex items-center justify-center gap-2 pt-8">
            {/* Previous Button */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-all"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Page Numbers */}
            {getPageNumbers().map((page, index) =>
              page === "..." ? (
                <span key={`ellipsis-${index}`} className="px-3 text-gray-500">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => handlePageChange(page as number)}
                  className={`h-10 min-w-[40px] px-3 rounded-lg font-semibold transition-all ${
                    currentPage === page
                      ? "bg-linear-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                      : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* Next Button */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-all"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
