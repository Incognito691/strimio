"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Maximize, 
  Minimize,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MovieDetails } from "@/features/movies/types";

interface MovieWatchPageProps {
  movie: MovieDetails;
}

export function MovieWatchPage({ movie }: MovieWatchPageProps) {
  const router = useRouter();
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const hideControlsTimeoutRef = useRef<NodeJS.Timeout>();

  // SuperEmbed URL
  const embedUrl = `https://multiembed.mov/?video_id=${movie.id}&tmdb=1`;

  // Handle fullscreen toggle
  const toggleFullscreen = async () => {
    if (!playerContainerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await playerContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Auto-hide controls
  const resetHideControlsTimer = () => {
    setShowControls(true);
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    hideControlsTimeoutRef.current = setTimeout(() => {
      if (isFullscreen) {
        setShowControls(false);
      }
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={playerContainerRef}
      className="relative w-full h-screen bg-black"
      onMouseMove={resetHideControlsTimer}
      onMouseEnter={() => setShowControls(true)}
    >
      {/* Video Player - SuperEmbed */}
      <iframe
        src={embedUrl}
        className="absolute inset-0 w-full h-full"
        frameBorder="0"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        title={`Watch ${movie.title}`}
      />

      {/* Custom Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-6 pointer-events-auto">
              <div className="flex items-center justify-between max-w-[1920px] mx-auto">
                {/* Back Button */}
                <Link
                  href={`/movie/${movie.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all"
                >
                  <ArrowLeft className="h-5 w-5" />
                  <span className="font-medium">Back to Details</span>
                </Link>

                {/* Movie Info */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <h1 className="text-xl font-bold text-white">{movie.title}</h1>
                    {movie.release_date && (
                      <p className="text-sm text-gray-300">
                        {new Date(movie.release_date).getFullYear()}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => router.push(`/movie/${movie.id}`)}
                    className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all"
                    title="Movie Info"
                  >
                    <Info className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pointer-events-auto">
              <div className="flex items-center justify-between max-w-[1920px] mx-auto">
                {/* Movie Title (for mobile) */}
                <div className="flex-1 min-w-0 md:hidden">
                  <h2 className="text-lg font-bold text-white truncate">{movie.title}</h2>
                </div>

                {/* Fullscreen Toggle */}
                <button
                  onClick={toggleFullscreen}
                  className="h-12 w-12 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all ml-auto"
                  title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                  {isFullscreen ? (
                    <Minimize className="h-6 w-6" />
                  ) : (
                    <Maximize className="h-6 w-6" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions Overlay (shows briefly on load) */}
      <AnimatePresence>
        {!isFullscreen && showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl bg-black/80 backdrop-blur-sm border border-white/20 text-white text-sm pointer-events-none"
          >
            Click the fullscreen button for the best experience
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
