"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Star, Clock, Calendar } from "lucide-react";
import type { Episode } from "@/features/movies/types";
import { getImageUrl, formatRuntime } from "@/lib/utils";

interface EpisodeCardProps {
  episode: Episode;
  showId: number;
  seasonNumber: number;
  viewMode: "grid" | "list";
  onClick: () => void;
}

export function EpisodeCard({
  episode,
  showId,
  seasonNumber,
  viewMode,
  onClick,
}: EpisodeCardProps) {
  if (viewMode === "list") {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="group relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
      >
        {/* Thumbnail */}
        <div className="relative w-full sm:w-64 aspect-video rounded-xl overflow-hidden bg-linear-to-br from-purple-900/40 to-fuchsia-900/40 shrink-0">
          {episode.still_path ? (
            <Image
              src={getImageUrl(episode.still_path, "w500")}
              alt={episode.name}
              fill
              className="object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl">
              📺
            </div>
          )}
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              className="h-16 w-16 rounded-full bg-linear-to-r from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-500/50"
            >
              <Play className="h-8 w-8 fill-white text-white ml-1" />
            </motion.div>
          </div>

          {/* Episode Number Badge */}
          <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-sm border border-white/20">
            <span className="text-sm font-bold text-white">
              E{episode.episode_number}
            </span>
          </div>
        </div>

        {/* Episode Info */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div className="space-y-2">
            {/* Title */}
            <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
              {episode.name}
            </h3>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
              {episode.air_date && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(episode.air_date).toLocaleDateString()}</span>
                </div>
              )}
              {episode.runtime && episode.runtime > 0 && (
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{formatRuntime(episode.runtime)}</span>
                </div>
              )}
              {episode.vote_average > 0 && (
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                  <span className="text-yellow-500 font-medium">
                    {episode.vote_average.toFixed(1)}
                  </span>
                </div>
              )}
            </div>

            {/* Overview */}
            {episode.overview && (
              <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">
                {episode.overview}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid View
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video bg-linear-to-br from-purple-900/40 to-fuchsia-900/40">
        {episode.still_path ? (
          <Image
            src={getImageUrl(episode.still_path, "w500")}
            alt={episode.name}
            fill
            className="object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl">
            📺
          </div>
        )}
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            className="h-14 w-14 rounded-full bg-linear-to-r from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-500/50"
          >
            <Play className="h-7 w-7 fill-white text-white ml-1" />
          </motion.div>
        </div>

        {/* Episode Number Badge */}
        <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-sm border border-white/20">
          <span className="text-xs font-bold text-white">
            E{episode.episode_number}
          </span>
        </div>

        {/* Rating Badge */}
        {episode.vote_average > 0 && (
          <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-sm border border-white/20 flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-bold text-yellow-500">
              {episode.vote_average.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Episode Info */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-2">
          {episode.name}
        </h3>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
          {episode.air_date && (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(episode.air_date).toLocaleDateString()}</span>
            </div>
          )}
          {episode.runtime && episode.runtime > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{formatRuntime(episode.runtime)}</span>
            </div>
          )}
        </div>

        {/* Overview */}
        {episode.overview && (
          <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
            {episode.overview}
          </p>
        )}
      </div>
    </motion.div>
  );
}
