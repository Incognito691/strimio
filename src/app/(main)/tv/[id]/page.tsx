// src/app/(main)/tv/[id]/page.tsx

import { Metadata } from "next";
import { notFound } from "next/navigation";

// Feature Imports
import { moviesApi } from "@/features/movies/api/queries";
import { TVShowDetailsContent } from "@/features/tv-shows/components/tv-show-details-content";

// 1. Define Props with Promises (Next.js 15 Standard)
interface TVShowPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// 2. Metadata generation must also await params
export async function generateMetadata(
  props: TVShowPageProps
): Promise<Metadata> {
  const params = await props.params;

  try {
    const show = await moviesApi.getTVShowDetailsExtended(Number(params.id));
    return {
      title: show.name,
      description: show.overview,
      openGraph: {
        title: show.name,
        description: show.overview,
        images: show.backdrop_path
          ? [`https://image.tmdb.org/t/p/original${show.backdrop_path}`]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title: show.name,
        description: show.overview,
        images: show.backdrop_path
          ? [`https://image.tmdb.org/t/p/original${show.backdrop_path}`]
          : [],
      },
    };
  } catch {
    return { title: "TV Show Not Found" };
  }
}

export default async function TVShowPage(props: TVShowPageProps) {
  // 3. AWAIT THE PROMISES HERE (Critical Fix)
  const params = await props.params;
  const searchParams = await props.searchParams;

  const showId = Number(params.id);
  if (Number.isNaN(showId)) {
    notFound();
  }

  // Fetch extended TV show details with error handling
  let show;
  try {
    show = await moviesApi.getTVShowDetailsExtended(showId);
  } catch (error) {
    console.error("Error fetching TV show details:", error);
    return notFound();
  }

  // Handle Query Params for Player
  const selectedSeason = searchParams.s ? Number(searchParams.s) : undefined;
  const selectedEpisode = searchParams.e ? Number(searchParams.e) : undefined;

  return (
    <TVShowDetailsContent
      show={show}
      initialSeason={selectedSeason}
      initialEpisode={selectedEpisode}
    />
  );
}
