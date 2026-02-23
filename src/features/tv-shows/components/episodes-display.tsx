"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EpisodeCard } from "./episode-card";
import type { Episode } from "@/features/movies/types";

interface EpisodesDisplayProps {
  episodes: Episode[];
  displayedEpisodes: Episode[];
  viewMode: "grid" | "list";
  isLoadingSeason: boolean;
  seasonError: string | null;
  showId: number;
  currentSeason: number;
  hasMoreEpisodes: boolean;
  showAllEpisodes: boolean;
  setShowAllEpisodes: (show: boolean) => void;
  episodesToShow: number;
  onEpisodeClick: (season: number, episode: number) => void;
}

export function EpisodesDisplay({
  episodes,
  displayedEpisodes,
  viewMode,
  isLoadingSeason,
  seasonError,
  showId,
  currentSeason,
  hasMoreEpisodes,
  showAllEpisodes,
  setShowAllEpisodes,
  episodesToShow,
  onEpisodeClick,
}: EpisodesDisplayProps) {
  if (isLoadingSeason) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 text-purple-500 animate-spin border-4 border-purple-500 border-t-transparent rounded-full" />
          <p className="text-gray-400 text-lg">Loading episodes...</p>
        </div>
      </div>
    );
  }

  if (seasonError) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4 max-w-md text-center">
          <div className="h-12 w-12 text-red-500" />
          <p className="text-red-400 text-lg font-medium">{seasonError}</p>
          <button className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (episodes.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 text-lg">No episodes available for this season.</p>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={viewMode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
              : "flex flex-col gap-3 sm:gap-4"
          }
        >
          {displayedEpisodes.map((episode) => (
            <div key={episode.id}>
              <EpisodeCard
                episode={episode}
                showId={showId}
                seasonNumber={currentSeason}
                viewMode={viewMode}
                onClick={() => onEpisodeClick(currentSeason, episode.episode_number)}
              />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {(hasMoreEpisodes || showAllEpisodes) && (
        <motion.div
          className="mt-6 flex items-center justify-center"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur">
            {!showAllEpisodes && hasMoreEpisodes && (
              <button
                onClick={() => setShowAllEpisodes(true)}
                className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
              >
                View more ({Math.max(episodes.length - episodesToShow, 0)} remaining)
              </button>
            )}

            {showAllEpisodes && (
              <button
                onClick={() => setShowAllEpisodes(false)}
                className="rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
              >
                View less
              </button>
            )}
          </div>
        </motion.div>
      )}
    </>
  );
}
