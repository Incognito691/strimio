import { MovieCard } from "@/features/movies/components/movie-card";
import type { MovieSummary, TVShowDetails } from "@/features/movies/types";

interface SimilarShowsProps {
  show: TVShowDetails;
}

export function SimilarShows({ show }: SimilarShowsProps) {
  if (!show.similar?.results || show.similar.results.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">You Might Also Like</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {show.similar.results.slice(0, 12).map((tvShow) => {
          // Transform TVShow to MovieSummary format for MovieCard
          const movieSummary: MovieSummary = {
            id: tvShow.id,
            title: tvShow.name,
            overview: tvShow.overview,
            posterPath: tvShow.poster_path,
            backdropPath: tvShow.backdrop_path,
            releaseDate: tvShow.first_air_date,
            voteAverage: tvShow.vote_average,
            voteCount: tvShow.vote_count,
            popularity: tvShow.popularity,
            genreIds: tvShow.genre_ids,
            isAdult: false,
            mediaType: "tv",
          };

          return (
            <MovieCard
              key={tvShow.id}
              movie={movieSummary}
              href={`/tv/${tvShow.id}`}
              type="tv"
              className="aspect-2/3"
            />
          );
        })}
      </div>
    </div>
  );
}
