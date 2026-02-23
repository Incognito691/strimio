"use client";

import * as React from "react";
import { Search, X, Film, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { moviesApi } from "@/features/movies/api/queries";
import { cn } from "@/lib/utils";
import Image from "next/image";

type MovieSearchResult = {
  id: number;
  title: string;
  poster_path?: string | null;
  release_date?: string;
  vote_average?: number;
};

export function MovieSearchBar() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<MovieSearchResult[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const searchRef = React.useRef<HTMLDivElement>(null);

  // Debounced search
  React.useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setIsLoading(true);
      try {
        const response = await moviesApi.searchMovies(query);
        const filtered = response.results.slice(0, 6);
        setResults(filtered);
        setIsOpen(true);
      } catch (error) {
        console.error("Search error:", error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // Close on outside click
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleResultClick = (movieId: number) => {
    router.push(`/movie/${movieId}`);
    setQuery("");
    setIsOpen(false);
    setIsFocused(false);
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <Search 
            className={cn(
              "h-5 w-5 transition-all duration-200",
              isFocused || query 
                ? "text-purple-400" 
                : "text-gray-500"
            )} 
          />
        </div>

        {/* Input */}
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            setIsFocused(true);
            if (query) setIsOpen(true);
          }}
          placeholder="Search movies..."
          className={cn(
            "h-12 w-full rounded-2xl border pl-12 pr-12 text-[15px] text-white placeholder:text-gray-500 font-medium",
            "transition-all duration-300",
            isFocused || isOpen
              ? "border-purple-500/50 bg-[#0a0414] shadow-lg shadow-purple-500/20 ring-2 ring-purple-500/20"
              : "border-purple-500/20 hover:bg-[#0a0414]/80 hover:border-purple-500/30"
          )}
        />

        {/* Clear Button */}
        <AnimatePresence>
          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              type="button"
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-6 w-6 flex items-center justify-center rounded-full bg-gray-700/50 hover:bg-gray-600 text-gray-400 hover:text-white transition-all"
            >
              <X className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 mt-2 bg-[#0f0c1b]/98 backdrop-blur-2xl border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-900/30 overflow-hidden max-h-[60vh] flex flex-col z-50"
          >
            {isLoading ? (
              <div className="p-8 flex flex-col items-center justify-center">
                <div className="relative">
                  <div className="h-10 w-10 rounded-full border-2 border-purple-500/20 border-t-purple-500 animate-spin" />
                </div>
                <p className="mt-3 text-sm text-gray-400">Searching movies...</p>
              </div>
            ) : results.length > 0 ? (
              <div className="overflow-y-auto overscroll-contain p-2">
                {results.map((movie, index) => {
                  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
                  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

                  return (
                    <motion.button
                      key={movie.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.3 }}
                      onClick={() => handleResultClick(movie.id)}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-purple-500/10 transition-all group relative overflow-hidden cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-linear-to-r from-purple-600/0 via-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* Poster */}
                      <div className="relative w-12 h-16 rounded-lg overflow-hidden bg-linear-to-br from-purple-900/40 to-fuchsia-900/40 shrink-0 ring-1 ring-purple-500/20 group-hover:ring-purple-500/40 transition-all">
                        {movie.poster_path ? (
                          <Image
                            src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="48px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Film className="h-6 w-6 text-purple-500/40" />
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 text-left min-w-0">
                        <div className="font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-1 mb-1">
                          {movie.title}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          {year && <span className="text-gray-500">{year}</span>}
                          {rating && (
                            <div className="flex items-center gap-1 text-yellow-500">
                              <TrendingUp className="h-3 w-3" />
                              <span className="text-xs font-medium">{rating}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="text-gray-600 group-hover:text-purple-400 transition-all group-hover:translate-x-1">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/10 mb-3">
                  <Search className="h-7 w-7 text-purple-500/40" />
                </div>
                <p className="text-gray-400 font-medium">No movies found</p>
                <p className="text-sm text-gray-500 mt-1">Try different keywords</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
