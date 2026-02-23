"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Play, Heart, TrendingUp, Users } from "lucide-react";
import { cn, formatRating } from "@/lib/utils";
import { useState } from "react";

export interface MovieSummary {
  id: number;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath?: string | null;
  releaseDate?: string;
  voteAverage?: number;
  voteCount?: number;
  popularity?: number;
  isAdult?: boolean;
  genreIds?: number[];
  runtime?: number;
}

export interface MovieCardProps {
  movie: MovieSummary;
  priority?: boolean;
  className?: string;
  index?: number;
  href?: string;
  type?: "movie" | "tv";
}

// Complete genre mapping from TMDB
const genreMap: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  // TV Genres
  10759: "Action & Adventure",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

// Determine quality based on vote average and popularity (real TMDB data)
const getQualityBadge = (voteAverage?: number, popularity?: number) => {
  if (!voteAverage || !popularity) return { label: "HD", class: "badge-hd" };
  
  // High quality: high rating + high popularity
  if (voteAverage >= 7.5 && popularity >= 100) {
    return { label: "4K", class: "badge-4k" };
  }
  // Medium quality: decent rating
  else if (voteAverage >= 6.0) {
    return { label: "HD", class: "badge-hd" };
  }
  // Lower quality
  else {
    return { label: "CAM", class: "badge-cam" };
  }
};

export function MovieCard({
  movie,
  priority,
  className,
  index = 0,
  href = `/movie/${movie.id}`,
  type = "movie",
}: MovieCardProps) {
  const { 
    title, 
    posterPath, 
    backdropPath,
    voteAverage, 
    voteCount,
    popularity,
    releaseDate, 
    isAdult, 
    genreIds = [],
    overview 
  } = movie;
  
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Use backdrop as fallback, then null
  const imageSrc = !imageError && posterPath ? posterPath : backdropPath;

  // Get quality badge based on real TMDB data
  const quality = getQualityBadge(voteAverage, popularity);

  // Get first 2 genres
  const genres = genreIds.slice(0, 2).map(id => genreMap[id]).filter(Boolean);

  // Format duration - use real runtime if available
  const duration = movie.runtime || (type === "movie" ? 120 : 45);
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  const durationText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  const year = releaseDate ? new Date(releaseDate).getFullYear() : null;

  // Format vote count
  const formattedVoteCount = voteCount 
    ? voteCount >= 1000 
      ? `${(voteCount / 1000).toFixed(1)}K` 
      : voteCount.toString()
    : "0";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn("group relative", className)}
    >
      <Link href={href}>
        <div className="relative aspect-2/3 w-full overflow-hidden rounded-2xl bg-[#0a0414] transition-all duration-300 group-hover:bg-[#0f0820]">
          {/* Poster Image */}
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width:768px) 50vw, (max-width:1200px) 33vw, 25vw"
              priority={priority}
              className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-90"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-linear-to-br from-purple-900/20 to-fuchsia-900/20">
              <Play className="h-16 w-16 text-white/30" />
            </div>
          )}

          {/* Top Overlay with Badges */}
          <div className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-10">
            {/* Quality Badge */}
            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg ${quality.class}`}>
              {quality.label}
            </span>

            {/* Like Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsLiked(!isLiked);
              }}
              className="h-9 w-9 rounded-full bg-black/70 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-black/90 hover:scale-110 transition-all"
            >
              <Heart
                className={`h-4.5 w-4.5 transition-all ${
                  isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                }`}
              />
            </button>
          </div>

          {/* Bottom Info Bar - Always Visible */}
          <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black via-black/95 to-transparent p-4 pb-3">
            <div className="flex items-center justify-between gap-2">
              {/* Rating */}
              {voteAverage && voteAverage > 0 && (
                <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/10">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-white font-bold">{formatRating(voteAverage)}</span>
                </div>
              )}

              {/* Year */}
              {year && (
                <div className="bg-black/50 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/10">
                  <span className="text-sm text-white font-semibold">{year}</span>
                </div>
              )}

              {/* Popularity Indicator */}
              {popularity && popularity > 50 && (
                <div className="flex items-center gap-1 bg-purple-500/20 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-purple-500/30">
                  <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
                </div>
              )}
            </div>
          </div>

          {/* Hover Overlay - Full Info */}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/90 via-50% to-transparent backdrop-blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 pb-4">
            {/* Title */}
            <h3 className="font-outfit text-lg font-bold text-white line-clamp-2 leading-tight mb-3">
              {title}
            </h3>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {genres.map((genre, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-white/10 border border-white/20 text-xs text-white font-medium"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {/* Stats Row */}
            <div className="flex items-center gap-3 mb-3 text-xs text-gray-300 flex-wrap">
              {/* Vote Count */}
              {voteCount && voteCount > 0 && (
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-gray-400" />
                  <span className="font-medium">{formattedVoteCount} votes</span>
                </div>
              )}

              {/* Popularity */}
              {popularity && popularity > 50 && (
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
                  <span className="font-medium">Trending</span>
                </div>
              )}

              {/* Adult Badge */}
              {isAdult && (
                <span className="px-2 py-0.5 rounded bg-red-600/30 border border-red-500/50 text-red-400 text-[10px] font-bold">
                  18+
                </span>
              )}
            </div>

            {/* Overview */}
            {overview && (
              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
                {overview}
              </p>
            )}

            {/* Watch Now Button */}
            <button className="w-full h-11 rounded-xl bg-linear-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02]">
              <Play className="h-4 w-4 fill-white" />
              Watch Now
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
