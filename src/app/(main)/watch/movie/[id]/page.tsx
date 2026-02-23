import { Metadata } from "next";
import { notFound } from "next/navigation";
import { moviesApi } from "@/features/movies/api/queries";
import { MovieWatchPage } from "@/features/video-player/components/movie-watch-page";

interface WatchMoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(
  props: WatchMoviePageProps
): Promise<Metadata> {
  const params = await props.params;
  try {
    const movie = await moviesApi.getMovieDetails(Number(params.id));
    return {
      title: `Watch ${movie.title}`,
      description: movie.overview,
    };
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function WatchMoviePage(props: WatchMoviePageProps) {
  const params = await props.params;
  const movieId = Number(params.id);
  
  if (Number.isNaN(movieId)) {
    notFound();
  }

  let movie;
  try {
    movie = await moviesApi.getMovieDetails(movieId);
  } catch {
    return notFound();
  }

  return <MovieWatchPage movie={movie} />;
}
