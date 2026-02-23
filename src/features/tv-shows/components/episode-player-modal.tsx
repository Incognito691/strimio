"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, List, ChevronLeft, ChevronRight } from "lucide-react";
import { usePlayerControls } from "../hooks/use-player-controls";
import { EpisodeSelectorOverlay } from "./episode-selector-overlay";
import type { Season, Episode } from "@/features/movies/types";

interface EpisodePlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  showId: number;
  showTitle: string;
  season: number;
  episode: number;
  episodeTitle: string;
  seasons: Season[];
  onEpisodeChange: (season: number, episode: number, episodeTitle: string) => void;
}

/**
 * Full-screen modal for video playback with advanced controls.
 * 
 * Features:
 * - Full-screen black background
 * - Fade transitions using AnimatePresence
 * - Auto-hide controls after 3.5s of inactivity
 * - Escape key to close modal
 * - SuperEmbed video player integration
 * 
 * Requirements: 3.1, 3.2, 13.2
 */
export function EpisodePlayerModal({
  isOpen,
  onClose,
  showId,
  showTitle,
  season,
  episode,
  episodeTitle,
  seasons,
  onEpisodeChange,
}: EpisodePlayerModalProps) {
  const { showControls } = usePlayerControls();
  const [showEpisodeSelector, setShowEpisodeSelector] = useState(false);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Generate SuperEmbed URL
  const embedUrl = `https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}`;

  // Get current season data for navigation
  const currentSeasonData = seasons?.find(s => s.season_number === season);
  const currentEpisodeData = currentSeasonData?.episodes?.find(e => e.episode_number === episode);

  // Ensure seasons is always an array to prevent runtime errors
  const safeSeasons = seasons || [];

  // Navigate to previous/next episode
  const navigateEpisode = (direction: 'prev' | 'next') => {
    if (!currentSeasonData?.episodes) return;

    const currentIndex = currentSeasonData.episodes.findIndex(e => e.episode_number === episode);

    if (direction === 'prev' && currentIndex > 0) {
      const prevEpisode = currentSeasonData.episodes[currentIndex - 1];
      onEpisodeChange(season, prevEpisode.episode_number, prevEpisode.name);
    } else if (direction === 'next' && currentIndex < currentSeasonData.episodes.length - 1) {
      const nextEpisode = currentSeasonData.episodes[currentIndex + 1];
      onEpisodeChange(season, nextEpisode.episode_number, nextEpisode.name);
    }
  };

  // Check if navigation is available
  const canGoPrev = currentSeasonData?.episodes && currentSeasonData.episodes.findIndex(e => e.episode_number === episode) > 0;
  const canGoNext = currentSeasonData?.episodes && currentSeasonData.episodes.findIndex(e => e.episode_number === episode) < (currentSeasonData.episodes.length - 1);

  // Handle episode selection from overlay
  const handleEpisodeSelect = (seasonNumber: number, episodeNumber: number, selectedEpisodeTitle: string) => {
    onEpisodeChange(seasonNumber, episodeNumber, selectedEpisodeTitle);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black"
        >
          {/* Top Controls Bar */}
          <AnimatePresence>
            {showControls && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="absolute top-0 left-0 right-0 z-10 bg-linear-to-b from-black/80 to-transparent"
              >
                <div className="flex items-center justify-between px-6 py-4">
                  {/* Left Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onClose}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Close player"
                    >
                      <X className="h-5 w-5" />
                      <span className="text-sm font-medium">Close</span>
                    </button>

                    {/* Previous Episode Button */}
                    <button
                      onClick={() => navigateEpisode('prev')}
                      disabled={!canGoPrev}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
                      aria-label="Previous episode"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Next Episode Button */}
                    <button
                      onClick={() => navigateEpisode('next')}
                      disabled={!canGoNext}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
                      aria-label="Next episode"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Episode Info */}
                  <div className="flex-1 text-center">
                    <h2 className="text-white font-semibold text-lg">
                      {showTitle}
                    </h2>
                    <p className="text-gray-300 text-sm">
                      S{season} E{episode} • {episodeTitle}
                    </p>
                  </div>

                  {/* Right Controls */}
                  <div className="flex items-center gap-2">
                    {/* Episode Selector Button */}
                    <button
                      onClick={() => setShowEpisodeSelector(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Episode selector"
                    >
                      <List className="h-5 w-5" />
                      <span className="text-sm font-medium">Episodes</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Video Player */}
          <div className="absolute inset-0 flex items-center justify-center">
            <iframe
              src={embedUrl}
              className="w-full h-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              title={`${showTitle} - S${season} E${episode}`}
            />
          </div>

          {/* Episode Selector Overlay */}
          <EpisodeSelectorOverlay
            isOpen={showEpisodeSelector}
            onClose={() => setShowEpisodeSelector(false)}
            seasons={safeSeasons}
            currentSeason={season}
            currentEpisode={episode}
            showTitle={showTitle}
            onEpisodeSelect={handleEpisodeSelect}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
