"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Maximize2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerEmbed } from "@/features/video-player/components/player-embed";

interface TVPlayerSectionProps {
  showId: number;
  showTitle: string;
  season: number;
  episode: number;
  episodeTitle?: string;
}

export function TVPlayerSection({
  showId,
  showTitle,
  season,
  episode,
  episodeTitle,
}: TVPlayerSectionProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const scrollToPlayer = () => {
    const node = playerRef.current;
    if (!node) return;
    node.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  useEffect(() => {
    setTimeout(scrollToPlayer, 120);
  }, [season, episode]);

  useEffect(() => {
    const handler = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handler);
    const vendorEvent =
      "onwebkitfullscreenchange" in document ? "webkitfullscreenchange" : null;
    if (vendorEvent) {
      document.addEventListener(vendorEvent, handler as EventListener);
    }
    return () => {
      document.removeEventListener("fullscreenchange", handler);
      if (vendorEvent) {
        document.removeEventListener(vendorEvent, handler as EventListener);
      }
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        if (isFullscreen) {
          exitFullscreen();
        } else {
          enterFullscreen();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  const enterFullscreen = () => {
    const element = containerRef.current;
    if (!element) return;

    if (element.requestFullscreen) {
      element.requestFullscreen();
      return;
    }

    const fallback = element as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
      msRequestFullscreen?: () => Promise<void>;
    };
    if (fallback.webkitRequestFullscreen) {
      fallback.webkitRequestFullscreen();
      return;
    }
    if (fallback.msRequestFullscreen) {
      fallback.msRequestFullscreen();
    }
  };

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
      return;
    }

    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void>;
      msExitFullscreen?: () => Promise<void>;
    };
    if (doc.webkitExitFullscreen) {
      doc.webkitExitFullscreen();
      return;
    }
    if (doc.msExitFullscreen) {
      doc.msExitFullscreen();
    }
  };

  const displayTitle = episodeTitle
    ? `S${season}E${episode}: ${episodeTitle}`
    : `Season ${season} Episode ${episode}`;

  return (
    <AnimatePresence>
      <motion.div
        ref={playerRef}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div
          ref={containerRef}
          className="relative mx-auto overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                <Play className="h-4 w-4" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs text-muted-foreground">Now Playing</p>
                <h3 className="text-sm font-medium text-white line-clamp-1 md:text-base">
                  {showTitle} — {displayTitle}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  isFullscreen ? exitFullscreen() : enterFullscreen()
                }
                title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              >
                <Maximize2 className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                title="Open in new tab"
              >
                <a
                  href={`https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <PlayerEmbed
            videoId={showId}
            type="tv"
            season={season}
            episode={episode}
            title={`${showTitle} - ${displayTitle}`}
          />

          <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-4 py-3 md:px-6">
            <p className="text-xs text-muted-foreground">
              Powered by SuperEmbed
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() =>
                  isFullscreen ? exitFullscreen() : enterFullscreen()
                }
              >
                <Maximize2 className="h-4 w-4" />
                {isFullscreen ? "Exit" : "Fullscreen"}
              </Button>
              <Button variant="ghost" size="sm" asChild className="gap-2">
                <a
                  href={`https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open in new tab
                </a>
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
