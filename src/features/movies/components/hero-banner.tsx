"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, Star } from "lucide-react";
import { Movie, TVShow } from "@/features/movies/types";
import { formatRating } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface HeroBannerProps {
  items: (Movie | TVShow)[];
  type: "movie" | "tv";
  trailerKeys?: (string | null)[]; // YouTube video keys for each item
}

const ROTATION_DURATION = 10000; // 10 seconds per item

export function HeroBanner({ items, type, trailerKeys = [] }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentItem = items[currentIndex];
  const title =
    type === "movie"
      ? (currentItem as Movie).title
      : (currentItem as TVShow).name;
  const overview = currentItem.overview;
  const isAdult = type === "movie" ? (currentItem as Movie).adult : false;
  const releaseDate =
    type === "movie"
      ? (currentItem as Movie).release_date
      : (currentItem as TVShow).first_air_date;

  // Auto-rotate items
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((current) => (current + 1) % items.length);
          return 0;
        }
        return prev + 1;
      });
    }, ROTATION_DURATION / 100);

    return () => clearInterval(interval);
  }, [items.length]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  return (
    <div className="relative h-[90vh] w-full overflow-hidden mb-12">
      {/* Backdrop Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {currentItem.backdrop_path && (
            <div className="relative w-full h-full">
              <Image
                src={`https://image.tmdb.org/t/p/original${currentItem.backdrop_path}`}
                alt={title}
                className="w-full h-full object-cover"
                fill
                priority
                sizes="100vw"
              />
              {/* Enhanced Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0414] via-[#0a0414]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0414]/95 via-[#0a0414]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0a0414]" />
              {/* Vignette effect */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/60" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end pb-28">
        <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl space-y-5"
            >
              {/* Quality Badge & Meta Info Row */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* Quality Badge - Randomized for demo */}
                {(() => {
                  const qualities = ['HD', '4K', 'CAM'];
                  const quality = qualities[currentItem.id % 3];
                  return (
                    <span
                      className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                        quality === '4K'
                          ? 'badge-4k'
                          : quality === 'HD'
                          ? 'badge-hd'
                          : 'badge-cam'
                      }`}
                    >
                      {quality}
                    </span>
                  );
                })()}
                
                {/* Rating */}
                {currentItem.vote_average > 0 && (
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-black/40 backdrop-blur-sm border border-white/10">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-white text-xs">
                      {formatRating(currentItem.vote_average)}
                    </span>
                  </div>
                )}
                
                {/* Year */}
                {releaseDate && (
                  <span className="px-3 py-1 rounded-md bg-black/40 backdrop-blur-sm border border-white/10 text-gray-200 font-semibold text-xs">
                    {new Date(releaseDate).getFullYear()}
                  </span>
                )}
                
                {/* Type */}
                <span className="px-3 py-1 rounded-md bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 text-purple-200 font-semibold text-xs">
                  {type === "movie" ? "Movie" : "TV Show"}
                </span>
                
                {/* Adult Badge */}
                {isAdult && (
                  <span className="px-3 py-1 rounded-md bg-red-600 border-2 border-red-500 text-white font-bold text-xs">
                    18+
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-outfit text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white drop-shadow-2xl">
                {title}
              </h1>

              {/* Overview */}
              <p className="text-base md:text-lg text-gray-200 line-clamp-2 max-w-3xl leading-relaxed drop-shadow-lg">
                {overview}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-3">
                <Link href={`/${type}/${currentItem.id}`}>
                  <Button
                    size="lg"
                    className="h-12 px-8 rounded-lg bg-white text-black hover:bg-gray-100 font-semibold shadow-xl hover:shadow-2xl transition-all group"
                  >
                    <Play className="h-4 w-4 mr-2 fill-black group-hover:scale-110 transition-transform" />
                    Watch Now
                  </Button>
                </Link>
                <Link href={`/${type}/${currentItem.id}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-8 rounded-lg border-2 border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur-xl transition-all group"
                  >
                    <Info className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    More Info
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Dot Navigation - Bottom Center */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-2.5">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="group relative"
              aria-label={`Go to slide ${index + 1}`}
            >
              <div
                className={`rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-3 h-3 bg-white shadow-lg shadow-white/50"
                    : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80 hover:scale-110"
                }`}
              />
              {/* Progress ring for active dot */}
              {index === currentIndex && (
                <svg
                  className="absolute inset-0 -m-1.5 w-6 h-6 -rotate-90"
                  viewBox="0 0 24 24"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: progress / 100 }}
                    transition={{ duration: 0.1 }}
                    style={{
                      pathLength: progress / 100,
                      strokeDasharray: "62.83",
                      strokeDashoffset: 62.83 * (1 - progress / 100),
                    }}
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
