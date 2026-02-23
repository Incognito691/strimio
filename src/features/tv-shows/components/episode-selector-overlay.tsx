"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { Season, Episode } from "@/features/movies/types";
import { getImageUrl } from "@/lib/utils";

interface EpisodeSelectorOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  seasons: Season[];
  currentSeason: number;
  currentEpisode: number;
  showTitle: string;
  onEpisodeSelect: (seasonNumber: number, episodeNumber: number, episodeTitle: string) => void;
}

/**
 * Overlay component for selecting episodes within the player modal.
 * 
 * Features:
 * - Season tabs navigation
 * - Episode grid with thumbnails
 * - Current episode highlighting
 * - Smooth transitions
 * - Click to play functionality
 */
export function EpisodeSelectorOverlay({
  isOpen,
  onClose,
  seasons,
  currentSeason,
  currentEpisode,
  showTitle,
  onEpisodeSelect,
}: EpisodeSelectorOverlayProps) {
  const [selectedSeasonTab, setSelectedSeasonTab] = useState(currentSeason);
  const [showAllEpisodes, setShowAllEpisodes] = useState(false);

  // Get current season data
  const currentSeasonData = seasons.find(s => s.season_number === selectedSeasonTab);
  const episodes = currentSeasonData?.episodes || [];

  // Debug: Log episode count
  console.log('Episode count:', episodes.length);

  // Debug: Log display state
  console.log('Show all episodes:', showAllEpisodes);
  console.log('Displayed episodes count:', (showAllEpisodes ? episodes : episodes.slice(0, 10)).length);

  // Show only first 10 episodes initially, or all if "View More" is clicked
  const displayedEpisodes = showAllEpisodes ? episodes : episodes.slice(0, 10);
  const hasMoreEpisodes = episodes.length > 10;

  // Handle season tab change
  const handleSeasonChange = (seasonNumber: number) => {
    setSelectedSeasonTab(seasonNumber);
    setShowAllEpisodes(false); // Reset view more when changing seasons
  };

  // Handle episode selection
  const handleEpisodeSelect = (episode: Episode) => {
    onEpisodeSelect(
      episode.season_number,
      episode.episode_number,
      episode.name
    );
    onClose();
  };

  // Handle view more episodes
  const handleViewMore = () => {
    setShowAllEpisodes(true);
  };

  // Navigate seasons
  const navigateSeason = (direction: 'prev' | 'next') => {
    const currentIndex = seasons.findIndex(s => s.season_number === selectedSeasonTab);
    if (direction === 'prev' && currentIndex > 0) {
      setSelectedSeasonTab(seasons[currentIndex - 1].season_number);
    } else if (direction === 'next' && currentIndex < seasons.length - 1) {
      setSelectedSeasonTab(seasons[currentIndex + 1].season_number);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-x-4 inset-y-8 md:inset-x-8 md:inset-y-16 bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div>
                <h2 className="text-2xl font-bold text-white">{showTitle}</h2>
                <p className="text-gray-400 mt-1">Select an episode to play</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white transition-colors"
                aria-label="Close episode selector"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Season Navigation */}
            <div className="flex items-center gap-2 p-4">
              <button
                onClick={() => navigateSeason('prev')}
                disabled={seasons.findIndex(s => s.season_number === selectedSeasonTab) === 0}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
                aria-label="Previous season"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {/* Season Tabs */}
              <div className="flex-1 flex gap-2 overflow-x-auto">
                {seasons.map((season) => (
                  <button
                    key={season.id}
                    onClick={() => handleSeasonChange(season.season_number)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${selectedSeasonTab === season.season_number
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                      }`}
                  >
                    {season.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => navigateSeason('next')}
                disabled={seasons.findIndex(s => s.season_number === selectedSeasonTab) === seasons.length - 1}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
                aria-label="Next season"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Episodes Grid */}
            <div className="p-4">
              <div className="max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 pr-2">
                {episodes.length > 0 ? (
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {displayedEpisodes.map((episode) => {
                      const isCurrentEpisode =
                        episode.season_number === currentSeason &&
                        episode.episode_number === currentEpisode;

                      return (
                        <motion.button
                          key={episode.id}
                          onClick={() => handleEpisodeSelect(episode)}
                          className={`group relative rounded-lg overflow-hidden transition-all ${isCurrentEpisode
                            ? "ring-2 ring-blue-500 bg-gray-800"
                            : "bg-gray-800 hover:bg-gray-700"
                            }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Episode Thumbnail */}
                          <div className="relative aspect-video bg-gray-900">
                            {episode.still_path ? (
                              <Image
                                src={getImageUrl(episode.still_path, "w500")}
                                alt={episode.name}
                                className="w-full h-full object-cover"
                                fill
                                sizes="100vw"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Play className="h-8 w-8 text-gray-600" />
                              </div>
                            )}

                            {/* Play Overlay */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Play className="h-12 w-12 text-white" />
                            </div>

                            {/* Current Episode Badge */}
                            {isCurrentEpisode && (
                              <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-blue-600 text-white text-xs font-medium rounded">
                                CURRENT
                              </div>
                            )}

                            {/* Episode Number Badge */}
                            <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/80 text-white text-xs font-medium rounded">
                              E{episode.episode_number}
                            </div>
                          </div>

                          {/* Episode Info */}
                          <div className="p-2 text-left">
                            <h3 className="font-medium text-white line-clamp-1 text-sm">
                              {episode.name}
                            </h3>
                            {episode.runtime && (
                              <p className="text-xs text-gray-400 mt-1">
                                {episode.runtime} min
                              </p>
                            )}
                            {episode.air_date && (
                              <p className="text-xs text-gray-500 mt-1">
                                {new Date(episode.air_date).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-400">No episodes available for this season</p>
                  </div>
                )}
              </div>

              {/* View More Button */}
              {hasMoreEpisodes && !showAllEpisodes && (
                <div className="mt-4 text-center">
                  <button
                    onClick={handleViewMore}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                  >
                    View More Episodes ({episodes.length - 10} remaining)
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
