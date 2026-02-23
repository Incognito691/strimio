"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Calendar, 
  Clock, 
  Play,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize,
  DollarSign,
  Globe,
  Building2,
} from "lucide-react";
import { MovieDetails } from "@/features/movies/types";
import { getImageUrl, formatRuntime } from "@/lib/utils";
import { MovieCard, MovieSummary } from "@/features/movies/components/movie-card";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

interface MovieDetailsContentProps {
  movie: MovieDetails;
}

export function MovieDetailsContent({ movie }: MovieDetailsContentProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [showControls, setShowControls] = useState(true);
  const hideControlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Get backdrop images from movie.images.backdrops
  const images = movie.images?.backdrops?.map(img => img.file_path) || [];

  // Get director and writers from crew
  const director = movie.credits?.crew.find(person => person.job === "Director");
  const writers = movie.credits?.crew.filter(person => 
    person.job === "Screenplay" || person.job === "Writer" || person.job === "Story"
  ).slice(0, 3);

  const similarMovies: MovieSummary[] =
    movie.similar?.results.slice(0, 12).map((item) => ({
      id: item.id,
      title: item.title,
      overview: item.overview,
      posterPath: item.poster_path ? getImageUrl(item.poster_path, "w500") : null,
      backdropPath: item.backdrop_path ? getImageUrl(item.backdrop_path, "w500") : null,
      releaseDate: item.release_date,
      voteAverage: item.vote_average,
      voteCount: item.vote_count,
      popularity: item.popularity,
      genreIds: [],
      isAdult: item.adult,
    })) ?? [];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // SuperEmbed URL
  const embedUrl = `https://multiembed.mov/?video_id=${movie.id}&tmdb=1`;

  // Format currency to $XM format
  const formatCurrency = (amount: number) => {
    if (amount === 0) return null;
    const millions = amount / 1000000;
    return `$${millions.toFixed(1)}M`;
  };

  // Auto-hide controls in theater mode
  const resetHideControlsTimer = () => {
    setShowControls(true);
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
    }
    hideControlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3500);
  };

  useEffect(() => {
    if (isPlayerOpen) {
      document.body.style.overflow = 'hidden';
      resetHideControlsTimer();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
      }
    };
  }, [isPlayerOpen]);

  // Get status badge color
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Released': return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'Post Production': return 'bg-blue-500/20 border-blue-500/30 text-blue-400';
      case 'In Production': return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400';
      default: return 'bg-gray-500/20 border-gray-500/30 text-gray-400';
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#0a0414]">
        {/* Full Backdrop Background */}
        <div className="relative h-screen w-full overflow-hidden">
          {/* Background Image */}
          {movie.backdrop_path && (
            <div className="absolute inset-0">
              <Image
                src={getImageUrl(movie.backdrop_path, "original")}
                alt={movie.title}
                fill
                priority
                className="object-cover"
                quality={100}
              />
              {/* Three-Layer Gradient Overlays */}
              <div className="absolute inset-0 bg-linear-to-t from-[#080310] via-[#080310]/80 to-[#080310]/20" />
              <div className="absolute inset-0 bg-linear-to-r from-[#080310] via-[#080310]/40 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#080310]" />
            </div>
          )}

          {/* Content Container */}
          <div className="relative z-10 h-full max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 lg:gap-12 w-full">
              {/* Poster Card with Neon Smoky Glow - Three Layers */}
              <ScrollReveal delay={0.2}>
                <div className="relative group">
                  {/* Layer 1: Pulsing Radial Blur (Outermost) */}
                  <div className="absolute -inset-8 rounded-full bg-radial-gradient from-purple-600/60 via-fuchsia-600/40 to-transparent blur-3xl opacity-70 group-hover:opacity-90 animate-pulse transition-opacity duration-700" />
                  
                  {/* Layer 2: Rotating Conic Gradient Ring */}
                  <div className="absolute -inset-6 rounded-full opacity-50 group-hover:opacity-70 transition-opacity duration-500">
                    <div className="w-full h-full rounded-full bg-conic-gradient from-purple-500 via-fuchsia-500 via-purple-500 to-fuchsia-500 blur-2xl animate-spin" style={{ animationDuration: '8s' }} />
                  </div>
                  
                  {/* Layer 3: Sharp Inner Glow */}
                  <div className="absolute -inset-3 rounded-3xl bg-linear-to-r from-purple-500 via-fuchsia-500 to-purple-500 blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Poster */}
                  <div className="relative w-[200px] sm:w-[240px] md:w-[280px] aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/50 ring-2 ring-purple-500/40 group-hover:ring-purple-400/60 transition-all duration-300">
                    {movie.poster_path ? (
                      <Image
                        src={getImageUrl(movie.poster_path, "w500")}
                        alt={movie.title}
                        fill
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-linear-to-br from-purple-900/40 to-fuchsia-900/40 flex items-center justify-center">
                        <span className="text-6xl">🎬</span>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              {/* Movie Info */}
              <div className="flex flex-col justify-center space-y-6">
                <ScrollReveal delay={0.3}>
                  <div className="space-y-4">
                    {/* Title */}
                    <h1 className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
                      {movie.title}
                    </h1>

                    {/* Tagline */}
                    {movie.tagline && (
                      <p className="text-xl md:text-2xl text-purple-300 italic font-light">
                        "{movie.tagline}"
                      </p>
                    )}

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-base md:text-lg">
                      {movie.vote_average > 0 && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/20 border border-yellow-500/30">
                          <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                          <span className="font-bold text-yellow-500">
                            {movie.vote_average.toFixed(1)}
                          </span>
                          <span className="text-gray-400 text-sm">
                            ({movie.vote_count?.toLocaleString()} votes)
                          </span>
                        </div>
                      )}
                      {movie.release_date && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Calendar className="h-5 w-5" />
                          <span>{new Date(movie.release_date).getFullYear()}</span>
                        </div>
                      )}
                      {movie.runtime && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Clock className="h-5 w-5" />
                          <span>{formatRuntime(movie.runtime)}</span>
                        </div>
                      )}
                      {movie.status && (
                        <div className={`px-4 py-2 rounded-xl border font-medium text-sm ${getStatusColor(movie.status)}`}>
                          {movie.status}
                        </div>
                      )}
                    </div>

                    {/* Genres */}
                    {movie.genres && movie.genres.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {movie.genres.map((genre) => (
                          <span
                            key={genre.id}
                            className="px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm font-medium"
                          >
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Director & Writers */}
                    <div className="flex flex-wrap gap-6 text-sm">
                      {director && (
                        <div>
                          <span className="text-gray-400">Director: </span>
                          <span className="text-white font-medium">{director.name}</span>
                        </div>
                      )}
                      {writers && writers.length > 0 && (
                        <div>
                          <span className="text-gray-400">Writers: </span>
                          <span className="text-white font-medium">
                            {writers.map(w => w.name).join(", ")}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Overview */}
                    <p className="text-lg text-gray-300 leading-relaxed max-w-3xl line-clamp-4">
                      {movie.overview}
                    </p>

                    {/* Cast Tube with Watch Now Button */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      {/* Watch Now Button */}
                      <motion.button
                        onClick={() => setIsPlayerOpen(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-linear-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all"
                      >
                        <Play className="h-6 w-6 fill-white" />
                        Watch Now
                      </motion.button>

                      {/* Cast Tube */}
                      {movie.credits?.cast && movie.credits.cast.length > 0 && (
                        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                          <div className="flex -space-x-3">
                            {movie.credits.cast.slice(0, 6).map((actor, index) => (
                              <div
                                key={actor.id}
                                className="relative h-10 w-10 rounded-full ring-2 ring-[#080310] overflow-hidden bg-linear-to-br from-purple-900/40 to-fuchsia-900/40"
                                style={{ zIndex: 10 - index }}
                              >
                                {actor.profile_path ? (
                                  <Image
                                    src={getImageUrl(actor.profile_path, "w500")}
                                    alt={actor.name}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <div className="flex h-full items-center justify-center text-xs">
                                    👤
                                  </div>
                                )}
                              </div>
                            ))}
                            {movie.credits.cast.length > 6 && (
                              <div className="relative h-10 w-10 rounded-full ring-2 ring-[#080310] bg-linear-to-br from-purple-600/60 to-fuchsia-600/60 flex items-center justify-center text-white text-sm font-bold">
                                +{movie.credits.cast.length - 6}
                              </div>
                            )}
                          </div>
                          <span className="text-sm text-gray-300 font-medium">Cast</span>
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-16 space-y-16">
          {/* Production Details Grid */}
          {(movie.budget || movie.revenue || movie.production_countries?.length || movie.production_companies?.length) && (
            <ScrollReveal delay={0.1}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
                  <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">Production Details</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {movie.budget && movie.budget > 0 && (
                    <div className="p-6 rounded-2xl bg-linear-to-br from-purple-500/10 to-fuchsia-500/10 border border-purple-500/20">
                      <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="h-5 w-5 text-purple-400" />
                        <span className="text-sm text-gray-400 font-medium">Budget</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{formatCurrency(movie.budget)}</p>
                    </div>
                  )}
                  {movie.revenue && movie.revenue > 0 && (
                    <div className="p-6 rounded-2xl bg-linear-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                      <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="h-5 w-5 text-green-400" />
                        <span className="text-sm text-gray-400 font-medium">Revenue</span>
                      </div>
                      <p className="text-2xl font-bold text-white">{formatCurrency(movie.revenue)}</p>
                    </div>
                  )}
                  {movie.production_countries && movie.production_countries.length > 0 && (
                    <div className="p-6 rounded-2xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Globe className="h-5 w-5 text-blue-400" />
                        <span className="text-sm text-gray-400 font-medium">Countries</span>
                      </div>
                      <p className="text-sm font-medium text-white line-clamp-2">
                        {movie.production_countries.map(c => c.name).join(", ")}
                      </p>
                    </div>
                  )}
                  {movie.production_companies && movie.production_companies.length > 0 && (
                    <div className="p-6 rounded-2xl bg-linear-to-br from-fuchsia-500/10 to-pink-500/10 border border-fuchsia-500/20">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-5 w-5 text-fuchsia-400" />
                        <span className="text-sm text-gray-400 font-medium">Companies</span>
                      </div>
                      <p className="text-sm font-medium text-white line-clamp-2">
                        {movie.production_companies.slice(0, 2).map(c => c.name).join(", ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          )}


          {/* Image Grid with Lightbox */}
          {images.length > 0 && (
            <ScrollReveal delay={0.2}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
                  <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">Images</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {images.slice(0, 15).map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setLightboxImage(img)}
                      className="relative aspect-video rounded-xl overflow-hidden bg-linear-to-br from-purple-900/40 to-fuchsia-900/40 ring-1 ring-purple-500/20 hover:ring-purple-500/40 transition-all group"
                    >
                      <Image
                        src={getImageUrl(img, "w500")}
                        alt={`${movie.title} image ${index + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <Maximize className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Similar Movies */}
          {similarMovies.length > 0 && (
            <ScrollReveal delay={0.3}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
                  <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">Similar Movies</h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                  {similarMovies.map((item, index) => (
                    <MovieCard 
                      key={item.id} 
                      movie={item} 
                      index={index}
                      type="movie"
                      href={`/movie/${item.id}`}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>

      {/* Theater/Modal Overlay for Video Player */}
      <AnimatePresence>
        {isPlayerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            onMouseMove={resetHideControlsTimer}
          >
            {/* Top Controls Bar - Always visible, auto-hide on mouse stop */}
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-0 left-0 right-0 z-20 bg-linear-to-b from-black/90 via-black/50 to-transparent p-6"
                >
                  <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-4">
                    {/* Close Button */}
                    <button
                      onClick={() => setIsPlayerOpen(false)}
                      className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all shadow-lg"
                    >
                      <X className="h-5 w-5" />
                      <span className="hidden sm:inline font-medium">Close</span>
                    </button>

                    {/* Movie Title */}
                    <div className="flex-1 text-center px-4">
                      <h2 className="text-lg md:text-xl font-bold text-white truncate">
                        {movie.title}
                      </h2>
                      {movie.release_date && (
                        <p className="text-sm text-gray-300">
                          {new Date(movie.release_date).getFullYear()}
                        </p>
                      )}
                    </div>

                    {/* Fullscreen Button */}
                    <button
                      onClick={() => {
                        const elem = document.documentElement;
                        if (!document.fullscreenElement) {
                          elem.requestFullscreen();
                        } else {
                          document.exitFullscreen();
                        }
                      }}
                      className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all shadow-lg"
                    >
                      <Maximize className="h-5 w-5" />
                      <span className="hidden sm:inline font-medium">Fullscreen</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Video Player - Full Rectangle, No Cutoff */}
            <div className="relative w-full h-full max-w-[95vw] max-h-[90vh] mx-auto">
              <div className="relative w-full h-full bg-black rounded-none overflow-hidden">
                <iframe
                  src={embedUrl}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  title={`Watch ${movie.title}`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all z-10"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Enlarged Image */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-7xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={getImageUrl(lightboxImage, "original")}
                alt="Enlarged view"
                fill
                className="object-contain"
                quality={100}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
