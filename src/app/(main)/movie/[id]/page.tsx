import { Metadata } from "next";
import { notFound } from "next/navigation";
import { moviesApi } from "@/features/movies/api/queries";
import { getImageUrl } from "@/lib/utils";
import { MovieDetailsContent } from "@/features/movies/components/movie-details-content";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata(
  props: MoviePageProps
): Promise<Metadata> {
  const params = await props.params;
  try {
    const movie = await moviesApi.getMovieDetails(Number(params.id));
    return {
      title: movie.title,
      description: movie.overview,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [getImageUrl(movie.backdrop_path, "original")]
          : [],
      },
      twitter: {
        card: "summary_large_image",
        title: movie.title,
        description: movie.overview,
        images: movie.backdrop_path
          ? [getImageUrl(movie.backdrop_path, "original")]
          : [],
      },
    };
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function MoviePage(props: MoviePageProps) {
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

  return <MovieDetailsContent movie={movie} />;
}
