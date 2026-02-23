"use client";

import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PlayerEmbedProps {
  videoId: number;
  type: "movie" | "tv";
  season?: number;
  episode?: number;
  title?: string;
}

export function PlayerEmbed({
  videoId,
  type,
  season,
  episode,
  title,
}: PlayerEmbedProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const playerUrl = (() => {
    const baseUrl = "https://multiembed.mov/?video_id=";
    const query = new URLSearchParams({ tmdb: "1" });

    if (type === "tv" && season !== undefined && episode !== undefined) {
      query.set("s", season.toString());
      query.set("e", episode.toString());
    }

    return `${baseUrl}${videoId}&${query.toString()}`;
  })();

  useEffect(() => {
    setLoading(true);
    setError(false);
  }, [playerUrl]);

  return (
    <div className="relative w-full rounded-2xl border border-white/10 bg-black/60">
      <AnimatePresence>
        {loading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/70"
          >
            <Loader2 className="h-12 w-12 animate-spin text-white/70" />
            <div className="text-center text-white">
              <p className="text-sm font-semibold">Loading player...</p>
              {title && <p className="text-xs text-white/70">{title}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-red-950/70 text-center text-white">
          <X className="h-10 w-10" />
          <p className="font-semibold">Failed to load player</p>
          <p className="text-sm text-white/80">Please try again later.</p>
        </div>
      )}

      <iframe
        src={playerUrl}
        className="h-[52vh] w-full rounded-2xl md:h-[62vh] lg:h-[72vh]"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        referrerPolicy="origin"
      />
    </div>
  );
}
