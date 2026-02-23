"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  Flame,
  Swords,
  Heart,
  Sparkles,
  Ghost,
  Drama,
  Laugh,
  Zap,
  Film,
  Music,
  Search,
  Globe,
  Tv,
  ChevronDown,
  Baby,
  Newspaper,
  Users,
  MessageCircle,
  Scale,
} from "lucide-react";
import { Genre } from "@/features/movies/types";
import { AsianLanguageSelector } from "./asian-language-selector";

interface TVGenreNavProps {
  genres: Genre[];
  selectedGenreId: number | null;
  selectedLanguage?: string | null;
  onLanguageSelect?: (lang: string | null) => void;
  selectedSort?: string;
}

const genreIcons: Record<string, React.ElementType> = {
  "Action & Adventure": Swords,
  Animation: Sparkles,
  Comedy: Laugh,
  Crime: Zap,
  Documentary: Film,
  Drama: Drama,
  Family: Heart,
  Kids: Baby,
  Mystery: Search,
  News: Newspaper,
  Reality: Users,
  "Sci-Fi & Fantasy": Sparkles,
  Soap: Drama,
  Talk: MessageCircle,
  "War & Politics": Scale,
  Western: Globe,
};

export function TVGenreNav({ genres, selectedGenreId, selectedLanguage = null, onLanguageSelect, selectedSort = "popularity.desc" }: TVGenreNavProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleGenreClick = (genreId: number | null) => {
    const params = new URLSearchParams();
    
    if (genreId !== null) {
      params.set("genre", genreId.toString());
    }
    
    if (selectedLanguage) {
      params.set("lang", selectedLanguage);
    }
    
    if (selectedSort !== "popularity.desc") {
      params.set("sort", selectedSort);
    }
    
    params.set("page", "1");
    
    const url = params.toString() ? `/tv?${params.toString()}` : "/tv";
    router.push(url);
    setIsOpen(false);
  };

  const allGenres = [{ id: 0, name: "All TV Shows" }, ...genres];

  // Get selected genre name
  const selectedGenreName = selectedGenreId 
    ? genres.find(g => g.id === selectedGenreId)?.name 
    : "All TV Shows";

  return (
    <div ref={containerRef} className="relative w-full bg-[#0a0414] border-y border-white/5">
      {/* Toggle Buttons - Centered */}
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-6">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {/* Browse by Genre Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-1 h-6 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
            <h2 className="font-outfit text-xl font-bold text-white">
              Browse by Genre
              {selectedGenreId && !selectedLanguage && (
                <span className="ml-2 text-purple-400">• {selectedGenreName}</span>
              )}
            </h2>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="h-5 w-5 text-purple-400" />
            </motion.div>
          </motion.button>

          {/* Language Filter Buttons */}
          {onLanguageSelect && (
            <>
              {/* Watch Hindi Series Button */}
              <motion.button
                onClick={() => onLanguageSelect(selectedLanguage === "hi" ? null : "hi")}
                className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all ${
                  selectedLanguage === "hi"
                    ? "bg-linear-to-br from-orange-600 to-red-600 text-white shadow-lg shadow-orange-500/30"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-1 h-6 bg-linear-to-b from-orange-500 to-red-600 rounded-full" />
                <h2 className="font-outfit text-xl font-bold">
                  Watch Hindi Series
                </h2>
              </motion.button>

              {/* Watch Asian Series Button with Dropdown */}
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={() => {
                    if (["ko", "ja", "zh"].includes(selectedLanguage || "")) {
                      onLanguageSelect(null);
                    } else {
                      onLanguageSelect("ko"); // Default to Korean
                    }
                  }}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all ${
                    ["ko", "ja", "zh"].includes(selectedLanguage || "")
                      ? "bg-linear-to-br from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/30"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="w-1 h-6 bg-linear-to-b from-green-500 to-emerald-600 rounded-full" />
                  <h2 className="font-outfit text-xl font-bold">
                    Watch Asian Series
                  </h2>
                </motion.button>
                
                {["ko", "ja", "zh"].includes(selectedLanguage || "") && (
                  <AsianLanguageSelector
                    selectedLanguage={selectedLanguage || "ko"}
                    onLanguageChangeAction={onLanguageSelect}
                    isActive={true}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Collapsible Genre Grid */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/5"
          >
            <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-8">
              {/* Genre Grid */}
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3"
              >
                {allGenres.map((genre, index) => {
                  const isActive = selectedGenreId === genre.id || (!selectedGenreId && genre.id === 0);
                  const Icon = genre.id === 0 ? Flame : genreIcons[genre.name] || Tv;

                  return (
                    <motion.button
                      key={genre.id}
                      onClick={() => handleGenreClick(genre.id === 0 ? null : genre.id)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.02 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative group"
                    >
                      <div
                        className={`flex flex-col items-center gap-3 p-4 rounded-2xl transition-all duration-300 ${
                          isActive
                            ? "bg-linear-to-br from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                            : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10 hover:border-white/20"
                        }`}
                      >
                        <Icon className={`h-6 w-6 ${isActive ? "" : "opacity-80"}`} />
                        <span className="font-semibold text-sm text-center line-clamp-1">
                          {genre.name}
                        </span>
                      </div>

                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activeTVGenre"
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-linear-to-r from-purple-500 to-fuchsia-500"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
