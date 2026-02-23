"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, SkipForward } from "lucide-react";
import type { Episode } from "@/features/movies/types";

interface AutoNextCountdownProps {
  isVisible: boolean;
  nextEpisode: Episode | null;
  showTitle: string;
  currentSeason: number;
  onPlayNext: () => void;
  onCancel: () => void;
  countdownDuration?: number; // in seconds, default 10
}

/**
 * Countdown overlay that appears when an episode is about to auto-play the next one.
 * 
 * Features:
 * - 10-second countdown timer
 * - Next episode preview with thumbnail
 * - Cancel and Play Now buttons
 * - Smooth animations
 * - Auto-progress circular indicator
 */
export function AutoNextCountdown({
  isVisible,
  nextEpisode,
  showTitle,
  currentSeason,
  onPlayNext,
  onCancel,
  countdownDuration = 10,
}: AutoNextCountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState(countdownDuration);
  const [progress, setProgress] = useState(0);

  // Reset countdown when visibility changes
  useEffect(() => {
    if (isVisible) {
      setTimeRemaining(countdownDuration);
      setProgress(0);
    }
  }, [isVisible, countdownDuration]);

  // Countdown timer
  useEffect(() => {
    if (!isVisible || !nextEpisode) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1;

        // Update progress (inverse of time remaining)
        setProgress(((countdownDuration - newTime) / countdownDuration) * 100);

        // Auto-play next episode when countdown reaches 0
        if (newTime <= 0) {
          onPlayNext();
          return 0;
        }

        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisible, nextEpisode, onPlayNext, countdownDuration]);

  if (!nextEpisode) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-70 bg-black/80 backdrop-blur-md flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative max-w-2xl w-full mx-4"
          >
            {/* Progress Ring Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-linear"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Countdown Timer */}
              <div className="absolute text-white text-3xl font-bold">
                {timeRemaining}
              </div>
            </div>

            {/* Content Card */}
            <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="p-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-2">Up Next</h2>
                <p className="text-gray-400">Next episode starts in {timeRemaining} seconds</p>
              </div>

              {/* Next Episode Preview */}
              <div className="flex flex-col md:flex-row items-center gap-6 p-6">
                {/* Episode Thumbnail */}
                <div className="relative w-48 h-28 shrink-0">
                  {nextEpisode.still_path ? (
                    <Image
                      src={`https://image.tmdb.org/t/p/w300${nextEpisode.still_path}`}
                      alt={nextEpisode.name}
                      className="w-full h-full object-cover rounded-lg"
                      fill
                      sizes="192px"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center">
                      <Play className="h-8 w-8 text-gray-600" />
                    </div>
                  )}

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>

                {/* Episode Info */}
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {showTitle}
                  </h3>
                  <h4 className="text-lg text-blue-400 mb-2">
                    S{currentSeason} E{nextEpisode.episode_number}: {nextEpisode.name}
                  </h4>

                  {nextEpisode.overview && (
                    <p className="text-gray-300 line-clamp-3 mb-3">
                      {nextEpisode.overview}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    {nextEpisode.runtime && (
                      <span>{nextEpisode.runtime} min</span>
                    )}
                    {nextEpisode.air_date && (
                      <span>{new Date(nextEpisode.air_date).toLocaleDateString()}</span>
                    )}
                    {nextEpisode.vote_average && (
                      <span>★ {nextEpisode.vote_average.toFixed(1)}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-4 p-6 border-t border-gray-800">
                <button
                  onClick={onCancel}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                  <span>Cancel</span>
                </button>

                <button
                  onClick={onPlayNext}
                  className="flex items-center gap-2 px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
                >
                  <SkipForward className="h-4 w-4" />
                  <span>Play Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
