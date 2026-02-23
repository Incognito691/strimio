"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { moviesApi } from "@/features/movies/api/queries";
import { TVShow } from "@/features/movies/types";
import { TVGenreNav } from "@/features/movies/components/tv-genre-nav";
import { TVGrid } from "@/features/movies/components/tv-grid";
import { TVLoader } from "@/features/movies/components/tv-loader";

export default function TVShowsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);
  
  const selectedGenreId = searchParams.get("genre") ? parseInt(searchParams.get("genre")!) : null;
  const currentPage = searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1;
  const selectedLanguage = searchParams.get("lang") || "";

  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const [shows, setShows] = useState<TVShow[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoadingShows, setIsLoadingShows] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Get genre name
  const selectedGenreName = selectedGenreId 
    ? genres.find(g => g.id === selectedGenreId)?.name 
    : null;

  // Load genres once
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Fetch TV genres
        const genresData = await moviesApi.getTVGenres();
        setGenres(genresData.genres);
      } catch (error) {
        console.error("Failed to load genres:", error);
      } finally {
        setIsInitialLoad(false);
      }
    };

    loadInitialData();
  }, []);

  // Load TV shows when genre, page, or language changes
  useEffect(() => {
    const loadShows = async () => {
      setIsLoadingShows(true);
      try {
        const showsData = await moviesApi.discoverTVShows({
          page: currentPage,
          genre: selectedGenreId ?? undefined,
          language: selectedLanguage || undefined,
        });

        setShows(showsData.results);
        setTotalPages(Math.min(showsData.total_pages, 500));
      } catch (error) {
        console.error("Failed to load TV shows:", error);
      } finally {
        setIsLoadingShows(false);
      }
    };

    if (!isInitialLoad) {
      loadShows();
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
    
    const url = params.toString() ? `/tv?${params.toString()}` : "/tv";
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
        <TVLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0414]">
      {/* Genre Navigation */}
      <TVGenreNav 
        genres={genres} 
        selectedGenreId={selectedGenreId}
        selectedLanguage={selectedLanguage}
        onLanguageSelect={handleLanguageSelect}
      />

      {/* TV Shows Grid with Loading State */}
      <div ref={gridRef} className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-16 relative min-h-[600px]">
        {isLoadingShows ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <TVLoader />
          </div>
        ) : (
          <TVGrid
            shows={shows}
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
