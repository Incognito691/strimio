"use client";

import { useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Movie, TVShow } from "@/features/movies/types";
import {
  MovieCard,
  MovieSummary,
} from "@/features/movies/components/movie-card";
import { getImageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface CarouselRowProps {
  title: string;
  items: Movie[] | TVShow[];
  type: "movie" | "tv";
}

export function CarouselRow({ title, items, type }: CarouselRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const normalizedItems = useMemo<MovieSummary[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        title: type === "movie" ? (item as Movie).title : (item as TVShow).name,
        overview: item.overview,
        posterPath: item.poster_path
          ? getImageUrl(item.poster_path, "w500")
          : null,
        backdropPath: item.backdrop_path
          ? getImageUrl(item.backdrop_path, "w500")
          : null,
        releaseDate:
          type === "movie"
            ? (item as Movie).release_date
            : (item as TVShow).first_air_date,
        voteAverage: item.vote_average,
        voteCount: item.vote_count,
        popularity: item.popularity,
        isAdult: type === "movie" ? (item as Movie).adult : false,
        genreIds: item.genre_ids,
        runtime: type === "movie" ? (item as Movie).runtime : undefined,
      })),
    [items, type]
  );

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (normalizedItems.length === 0) return null;

  return (
    <div className="relative group/carousel px-8">
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
      >
        {normalizedItems.map((movie, index) => (
          <div
            key={movie.id}
            className="w-[220px] shrink-0 sm:w-[240px] md:w-[260px] lg:w-[280px] xl:w-[300px]"
          >
            <MovieCard movie={movie} index={index} type={type} href={`/${type}/${movie.id}`} />
          </div>
        ))}

        {/* View More Card */}
        <Link href={type === "movie" ? "/movies" : "/tv"} className="shrink-0">
          <div className="w-[220px] sm:w-[240px] md:w-[260px] lg:w-[280px] xl:w-[300px] aspect-2/3 flex flex-col items-center justify-center gap-4 cursor-pointer">
            <div className="h-20 w-20 rounded-full bg-linear-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-500/30 transition-all">
              <ArrowRight className="h-10 w-10 text-white" />
            </div>
            <div className="text-center px-4">
              <p className="font-outfit text-xl font-bold text-white mb-1">View More</p>
              <p className="text-sm text-gray-400">Explore all {type === "movie" ? "movies" : "shows"}</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/80 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-black/90 hover:border-purple-500/50 transition-all z-10"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/80 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white opacity-0 group-hover/carousel:opacity-100 hover:bg-black/90 hover:border-purple-500/50 transition-all z-10"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
