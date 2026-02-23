"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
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
  Tv,
  Globe,
} from "lucide-react";

interface Genre {
  id: number;
  name: string;
}

interface GenreNavProps {
  movieGenres: Genre[];
  tvGenres: Genre[];
}

// Icon mapping for common genres
const genreIcons: Record<string, React.ElementType> = {
  "Action": Swords,
  "Adventure": Sparkles,
  "Animation": Sparkles,
  "Comedy": Laugh,
  "Crime": Zap,
  "Drama": Drama,
  "Horror": Ghost,
  "Romance": Heart,
  "Thriller": Zap,
  "Science Fiction": Sparkles,
  "Fantasy": Sparkles,
  "Music": Music,
  "Mystery": Search,
  "Family": Heart,
  "War": Swords,
  "Western": Globe,
  "Documentary": Film,
  "History": Globe,
  "TV Movie": Tv,
};

export function GenreNav({ movieGenres, tvGenres }: GenreNavProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const activeGenreId = searchParams.get("genre");
  const activeType = searchParams.get("type") || "movie";

  // Combine ALL genres from both movie and TV - no filtering, show everything
  const allGenres = [
    { id: 0, name: "Trending", special: true },
    ...movieGenres, // All movie genres
    ...tvGenres.filter(tvGenre => !movieGenres.some(mg => mg.id === tvGenre.id)), // Add unique TV genres
  ];

  console.log('Total genres displayed:', allGenres.length); // Debug log

  const handleGenreClick = (genreId: number, genreName: string) => {
    if (genreId === 0) {
      // Trending - clear filters
      router.push("/");
    } else {
      // Set genre filter
      router.push(`/?genre=${genreId}&type=${activeType}&name=${encodeURIComponent(genreName)}`);
    }
  };

  return (
    <div className="relative w-full bg-[#0a0414] border-b border-white/5 overflow-hidden">
      <div className="relative py-6">
        {/* Marquee Container - Duplicate sets for seamless infinite loop */}
        <div className="flex gap-4 animate-marquee hover:pause-marquee">
          {/* Render genres twice - animation moves exactly 50% so it loops perfectly */}
          {[0, 1].map((setIndex) => (
            <div key={`set-${setIndex}`} className="flex gap-4 shrink-0">
              {allGenres.map((genre) => {
                const isActive = activeGenreId === String(genre.id) || (!activeGenreId && genre.id === 0);
                const Icon = genre.id === 0 ? Flame : genreIcons[genre.name] || Film;

                return (
                  <motion.button
                    key={`${setIndex}-${genre.id}`}
                    onClick={() => handleGenreClick(genre.id, genre.name)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative shrink-0"
                  >
                    <div
                      className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
                        isActive
                          ? "bg-linear-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30"
                          : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10 hover:border-white/20"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isActive ? "" : "opacity-80"}`} />
                      <span className="font-semibold text-base">
                        {genre.name}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-[#0a0414] to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-[#0a0414] to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}
