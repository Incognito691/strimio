"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { moviesApi } from "@/features/movies/api/queries";
import { Movie } from "@/features/movies/types";
import { MoviesGenreNav } from "@/features/movies/components/movies-genre-nav";
import { MoviesGrid } from "@/features/movies/components/movies-grid";
import { MoviesLoader } from "@/features/movies/components/movies-loader";

export default function MoviesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);
  
  const selectedGenreId = searchParams.get("genre") ? parseInt(searchParams.get("genre")!) : null;
  const currentPage = searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1;
  const selectedLanguage = searchParams.get("lang") || "";

  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoadingMovies, setIsLoadingMovies] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Get genre name
  const selectedGenreName = selectedGenreId 
    ? genres.find(g => g.id === selectedGenreId)?.name 
    : null;

  // Load genres once
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Fetch genres
        const genresData = await moviesApi.getMovieGenres();
        setGenres(genresData.genres);
      } catch (error) {
        console.error("Failed to load genres:", error);
      } finally {
        setIsInitialLoad(false);
      }
    };

    loadInitialData();
  }, []);

  // Load movies when genre, page, or language changes
  useEffect(() => {
    const loadMovies = async () => {
      setIsLoadingMovies(true);
      try {
        const moviesData = await moviesApi.discoverMovies({
          page: currentPage,
          genre: selectedGenreId ?? undefined,
          language: selectedLanguage || undefined,
        });

        setMovies(moviesData.results);
        setTotalPages(Math.min(moviesData.total_pages, 500));
      } catch (error) {
        console.error("Failed to load movies:", error);
      } finally {
        setIsLoadingMovies(false);
      }
    };

    if (!isInitialLoad) {
      loadMovies();
    }
  }, [selectedGenreId, currentPage, selectedLanguage, isInitialLoad]);

  const handleLanguageSelect = (lang: string | null) => {
    const params = new URLSearchParams();
    params.set("page", "1");
    
    if (lang) {
      params.set("lang", lang);
    }
    
    if (selectedGenreId) {
      params.set("genre", selectedGenreId.toString());
    }
    
    const url = params.toString() ? `/movies?${params.toString()}` : "/movies";
    router.push(url);
  };

  const getLanguageLabel = () => {
    if (selectedLanguage === "hi") return "Hindi";
    if (selectedLanguage === "ko") return "Korean";
    if (selectedLanguage === "ja") return "Japanese";
    if (selectedLanguage === "zh") return "Chinese";
    return null;
  };

  if (isInitialLoad) {
    return (
      <div className="min-h-screen bg-[#0a0414] flex items-center justify-center">
        <MoviesLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0414]">
      {/* Genre Navigation */}
      <MoviesGenreNav 
        genres={genres} 
        selectedGenreId={selectedGenreId}
        selectedLanguage={selectedLanguage}
        onLanguageSelect={handleLanguageSelect}
      />

      {/* Movies Grid with Loading State */}
      <div ref={gridRef} className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-16 relative min-h-[600px]">
        {isLoadingMovies ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <MoviesLoader />
          </div>
        ) : (
          <MoviesGrid
            movies={movies}
            currentPage={currentPage}
            totalPages={totalPages}
            selectedGenreId={selectedGenreId}
            genreName={getLanguageLabel() || selectedGenreName}
            selectedLanguage={selectedLanguage}
          />
        )}
      </div>
    </div>
  );
}
