import { moviesApi } from "@/features/movies/api/queries";
import { Movie, TVShow } from "@/features/movies/types";
import { HeroBanner } from "@/features/movies/components/hero-banner";
import { CarouselRow } from "@/features/movies/components/carousel-row";
import { ContinueWatchingRow } from "@/features/movies/components/continue-watching-row";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GenreNav } from "@/components/layout/genre-nav";

export const revalidate = 3600;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ genre?: string; type?: string; name?: string }>;
}) {
  // Await searchParams in Next.js 15
  const params = await searchParams;
  const genreId = params.genre ? parseInt(params.genre) : null;
  const contentType = (params.type as "movie" | "tv") || "movie";
  const genreName = params.name;

  // Fetch genres first
  const [movieGenresData, tvGenresData] = await Promise.all([
    moviesApi.getMovieGenres(),
    moviesApi.getTVGenres(),
  ]);

  const movieGenres = movieGenresData.genres;
  const tvGenres = tvGenresData.genres;

  // Fetch content based on genre filter or default trending
  let trendingMovies: Movie[] = [];
  let popularMovies: Movie[] = [];
  let trendingTVShows: TVShow[] = [];
  let popularTVShows: TVShow[] = [];
  let nowPlaying: Movie[] = [];
  let genreMovies: Movie[] = [];
  let genreTVShows: TVShow[] = [];

  if (genreId) {
    // Fetch both movies and TV shows for the selected genre
    const [movieResults, tvResults] = await Promise.all([
      moviesApi.discoverByGenre({
        type: "movie",
        genreId,
        page: 1,
      }),
      moviesApi.discoverByGenre({
        type: "tv",
        genreId,
        page: 1,
      }),
    ]);
    
    genreMovies = movieResults.results as Movie[];
    genreTVShows = tvResults.results as TVShow[];
  } else {
    // Default: fetch all trending content
    [trendingMovies, popularMovies, trendingTVShows, popularTVShows, nowPlaying] =
      await Promise.all([
        moviesApi.getTrendingMovies().then((res) => res.results),
        moviesApi.getPopularMovies().then((res) => res.results),
        moviesApi.getTrendingTVShows().then((res) => res.results),
        moviesApi.getPopularTVShows().then((res) => res.results),
        moviesApi.getNowPlayingMovies().then((res) => res.results),
      ]);
  }

  const featuredItems = trendingMovies.slice(0, 5); // Get top 5 for hero rotation

  // Fetch trailer keys for featured items
  const trailerKeys = await Promise.all(
    featuredItems.map(async (movie) => {
      try {
        const videos = await moviesApi.getMovieVideos(movie.id);
        // Find official trailer or teaser
        const trailer = videos.results.find(
          (video) =>
            video.site === "YouTube" &&
            video.official &&
            (video.type === "Trailer" || video.type === "Teaser")
        );
        return trailer?.key || null;
      } catch (error) {
        console.error(`Failed to fetch trailer for movie ${movie.id}:`, error);
        return null;
      }
    })
  );

  return (
    <div className="min-h-screen bg-[#0a0414]">
      {/* Hero Section */}
      {featuredItems.length > 0 && (
        <HeroBanner items={featuredItems} type="movie" trailerKeys={trailerKeys} />
      )}

      {/* Content Sections */}
      <div className="relative">
        {/* Genre Navigation */}
        <GenreNav movieGenres={movieGenres} tvGenres={tvGenres} />
        
        <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 space-y-20 pb-24 pt-12">
          {genreId && genreName ? (
            // Filtered by Genre - Show both movies and TV shows
            <>
              <ScrollReveal delay={0.1}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          {genreName} Movies
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Discover amazing {genreName.toLowerCase()} films</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow
                    title=""
                    items={genreMovies}
                    type="movie"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-fuchsia-500 via-pink-500 to-fuchsia-600 rounded-full shadow-lg shadow-fuchsia-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          {genreName} TV Shows
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Binge-worthy {genreName.toLowerCase()} series</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow
                    title=""
                    items={genreTVShows}
                    type="tv"
                  />
                </div>
              </ScrollReveal>
            </>
          ) : (
            // Default: Show all sections
            <>
              {/* Continue Watching */}
              <ScrollReveal delay={0.1}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Continue Watching
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Pick up where you left off</p>
                      </div>
                    </div>
                  </div>
                  <ContinueWatchingRow />
                </div>
              </ScrollReveal>

              {/* Trending Movies */}
              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Trending Movies
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">What's hot right now</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow title="" items={trendingMovies} type="movie" />
                </div>
              </ScrollReveal>

              {/* Popular TV Shows */}
              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-fuchsia-500 via-pink-500 to-fuchsia-600 rounded-full shadow-lg shadow-fuchsia-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Popular TV Shows
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Fan favorites everyone's watching</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow title="" items={popularTVShows} type="tv" />
                </div>
              </ScrollReveal>

              {/* Now Playing */}
              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Now Playing in Theaters
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Catch them on the big screen</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow title="" items={nowPlaying} type="movie" />
                </div>
              </ScrollReveal>

              {/* Popular Movies */}
              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-500 via-fuchsia-500 to-purple-600 rounded-full shadow-lg shadow-purple-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Popular Movies
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Audience favorites of all time</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow title="" items={popularMovies} type="movie" />
                </div>
              </ScrollReveal>

              {/* Trending TV Shows */}
              <ScrollReveal delay={0.15}>
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-fuchsia-500 via-pink-500 to-fuchsia-600 rounded-full shadow-lg shadow-fuchsia-500/50" />
                      <div>
                        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white tracking-tight">
                          Trending TV Shows
                        </h2>
                        <p className="text-sm text-gray-400 mt-1">Series making waves</p>
                      </div>
                    </div>
                  </div>
                  <CarouselRow title="" items={trendingTVShows} type="tv" />
                </div>
              </ScrollReveal>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
