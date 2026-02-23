"use client";

import { motion } from "framer-motion";
import { Grid3x3, List } from "lucide-react";
import type { Season } from "@/features/movies/types";

interface SeasonSelectorProps {
  seasons: Season[];
  currentSeason: number;
  onSeasonChange: (seasonNumber: number) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

export function SeasonSelector({
  seasons,
  currentSeason,
  onSeasonChange,
  viewMode,
  onViewModeChange,
}: SeasonSelectorProps) {
  // Filter out season 0 (specials) and sort by season number
  const filteredSeasons = seasons
    .filter(season => season.season_number > 0)
    .sort((a, b) => a.season_number - b.season_number);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <h3 className="text-sm font-semibold tracking-wide text-white/90">Seasons</h3>
      </div>

      {/* Season Tabs */}
      <div className="flex-1">
        <div className="flex h-full gap-2 overflow-x-auto overflow-y-hidden pr-1 [scrollbar-width:thin]">
          {filteredSeasons.map((season) => (
            <motion.button
              key={season.id}
              onClick={() => onSeasonChange(season.season_number)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${currentSeason === season.season_number
                ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                : "bg-white/5 text-gray-200 hover:bg-white/10"
                }`}
              whileHover={{ opacity: 0.98 }}
              whileTap={{ opacity: 0.96 }}
            >
              {season.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* View Controls */}
      <div className="flex items-center justify-between gap-3 md:justify-end">
        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur">
          <motion.button
            onClick={() => onViewModeChange("grid")}
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${viewMode === "grid"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-200 hover:bg-white/10"
              }`}
            whileHover={{ opacity: 0.98 }}
            whileTap={{ opacity: 0.96 }}
          >
            <Grid3x3 className="h-4 w-4" />
            <span className="hidden sm:inline">Grid</span>
          </motion.button>

          <motion.button
            onClick={() => onViewModeChange("list")}
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${viewMode === "list"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-200 hover:bg-white/10"
              }`}
            whileHover={{ opacity: 0.98 }}
            whileTap={{ opacity: 0.96 }}
          >
            <List className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
