"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getImageUrl } from "@/lib/utils";
import { useWatchStore } from "@/features/watch-progress/store";

export function ContinueWatchingRow() {
  const { watchProgress, removeFromWatchProgress } = useWatchStore();

  if (watchProgress.length === 0) return null;

  return (
    <div className="space-y-4 animate-slide-up">
      <h2 className="text-2xl md:text-3xl font-bold px-4 md:px-0">
        Continue Watching
      </h2>
      <div className="flex overflow-x-auto gap-4 px-4 pb-4 md:px-0">
        {watchProgress.map((item) => {
          const href =
            item.type === "tv"
              ? `/tv/${item.tmdbId}?s=${item.season}&e=${item.episode}`
              : `/movie/${item.tmdbId}`;

          return (
            <div
              key={item.id}
              className="group relative w-[280px] flex-shrink-0 sm:w-[320px]"
            >
              <Link href={href}>
                <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                  {item.backdrop && (
                    <Image
                      src={getImageUrl(item.backdrop, "w500")}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-colors group-hover:bg-black/60">
                    <div className="glow-ring flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 opacity-0 transition-opacity group-hover:opacity-100">
                      <Play className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <Progress value={item.progress} className="h-1" />
                  </div>
                </div>
                <div className="mt-2 space-y-1">
                  <h3 className="line-clamp-1 text-sm font-semibold">
                    {item.title}
                  </h3>
                  {item.type === "tv" && item.episodeTitle && (
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      S{item.season} E{item.episode}: {item.episodeTitle}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {Math.round(item.progress)}% watched
                  </p>
                </div>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 rounded-full bg-black/60 opacity-0 backdrop-blur group-hover:opacity-100"
                onClick={(event) => {
                  event.preventDefault();
                  removeFromWatchProgress(item.id);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
