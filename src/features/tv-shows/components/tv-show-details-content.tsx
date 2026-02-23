"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Star,
  Calendar,
  Clock,
  Play,
  Loader2,
  AlertCircle,
  Globe,
  Building2,
  Tv,
} from "lucide-react";
import type { TVShowDetails, Season, MovieSummary } from "@/features/movies/types";
import { getImageUrl, formatRuntime } from "@/lib/utils";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EpisodesDisplay } from "./episodes-display";
import { ProductionDetails } from "./production-details";
import { SimilarShows } from "./similar-shows";
import { EpisodePlayerModal } from "./episode-player-modal";
import { moviesApi } from "@/features/movies/api/queries";
import { SeasonSelector } from "./season-selector";

interface TVShowDetailsContentProps {
  show: TVShowDetails;
  initialSeason?: number;
  initialEpisode?: number;
}

export function TVShowDetailsContent({
  show,
  initialSeason,
  initialEpisode,
}: TVShowDetailsContentProps) {
  // Player modal state
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [currentSeason, setCurrentSeason] = useState<number>(
    initialSeason || show.seasons?.[0]?.season_number || 1
  );
  const [currentEpisode, setCurrentEpisode] = useState<number>(
    initialEpisode || 1
  );

  // View mode state for episodes display
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showAllEpisodes, setShowAllEpisodes] = useState(false);
  const [episodesToShow, setEpisodesToShow] = useState(10);

  // Season data state
  const [seasonData, setSeasonData] = useState<Map<number, Season>>(new Map());
  const [isLoadingSeason, setIsLoadingSeason] = useState(false);
  const [seasonError, setSeasonError] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  // Handle episode change from player modal
  const handleEpisodeChange = (season: number, episode: number, episodeTitle: string) => {
    setCurrentSeason(season);
    setCurrentEpisode(episode);

    // Update URL parameters
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set('s', season.toString());
    newParams.set('e', episode.toString());
    router.push(`?${newParams.toString()}`, { scroll: false });
  };

  // Get seasons with episodes for player modal
  const seasonsWithEpisodes = Array.from(seasonData.values());

  // Get creators and writers from crew
  const creators = show.created_by || [];
  const writers = show.credits?.crew.filter(person =>
    person.job === "Writer" || person.job === "Story"
  ).slice(0, 3) || [];

  // Parse URL parameters for season and episode on mount and when they change
  useEffect(() => {
    const seasonParam = searchParams.get("s");
    const episodeParam = searchParams.get("e");

    if (seasonParam && episodeParam) {
      const season = parseInt(seasonParam, 10);
      const episode = parseInt(episodeParam, 10);

      // Validate parameters
      if (!isNaN(season) && !isNaN(episode) && season > 0 && episode > 0) {
        setCurrentSeason(season);
        setCurrentEpisode(episode);
        setIsPlayerOpen(true);
      }
    }
  }, [searchParams]);

  // Fetch season details when season changes
  useEffect(() => {
    const fetchSeasonDetails = async () => {
      // Check if we already have this season's data
      if (seasonData.has(currentSeason)) {
        return;
      }

      setIsLoadingSeason(true);
      setSeasonError(null);

      try {
        const season = await moviesApi.getSeasonDetails(show.id, currentSeason);
        setSeasonData(prev => new Map(prev).set(currentSeason, season));
      } catch (error) {
        console.error('Failed to fetch season details:', error);
        setSeasonError('Failed to load episodes. Please try again.');
      } finally {
        setIsLoadingSeason(false);
      }
    };

    fetchSeasonDetails();
  }, [currentSeason, show.id, seasonData]);

  // Update URL when episode changes
  const updateURL = (season: number, episode: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("s", season.toString());
    params.set("e", episode.toString());
    router.push(`/tv/${show.id}?${params.toString()}`, { scroll: false });
  };

  // Handler to open player with specific episode
  const openPlayer = (season: number, episode: number) => {
    setCurrentSeason(season);
    setCurrentEpisode(episode);
    setIsPlayerOpen(true);
    updateURL(season, episode);
  };

  // Handler to close player
  const closePlayer = () => {
    setIsPlayerOpen(false);
    // Optionally clear URL parameters
    router.push(`/tv/${show.id}`, { scroll: false });
  };

  // Handle season change
  const handleSeasonChange = (seasonNumber: number) => {
    setCurrentSeason(seasonNumber);
    setShowAllEpisodes(false); // Reset view more when changing seasons
    // The useEffect will handle fetching season details
  };

  // Handler for view mode change
  const handleViewModeChange = (mode: "grid" | "list") => {
    setViewMode(mode);
  };

  // Handler for episodes to show count
  const handleEpisodesToShowChange = (count: number) => {
    setEpisodesToShow(count);
    setShowAllEpisodes(false); // Reset to show limited episodes when changing count
  };

  // Get current season data
  const currentSeasonData = seasonData.get(currentSeason);
  const episodes = currentSeasonData?.episodes || [];

  // Show only first 10 episodes initially, or all if "View More" is clicked
  const displayedEpisodes = showAllEpisodes ? episodes : episodes.slice(0, episodesToShow);
  const hasMoreEpisodes = episodes.length > episodesToShow;

  // Get status badge color
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Returning Series': return 'bg-green-500/20 border-green-500/30 text-green-400';
      case 'Ended': return 'bg-red-500/20 border-red-500/30 text-red-400';
      case 'Canceled': return 'bg-gray-500/20 border-gray-500/30 text-gray-400';
      case 'In Production': return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400';
      default: return 'bg-blue-500/20 border-blue-500/30 text-blue-400';
    }
  };

  return (
    <>
      <div className="min-h-screen bg-[#0a0414]">
        {/* Full Backdrop Background */}
        <div className="relative h-screen w-full overflow-hidden">
          {/* Background Image */}
          {show.backdrop_path && (
            <div className="absolute inset-0">
              <Image
                src={getImageUrl(show.backdrop_path, "original")}
                alt={show.name}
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
                    <div className="w-full h-full rounded-full bg-conic-gradient from-purple-500 via-fuchsia-500 to-fuchsia-500 blur-2xl animate-spin" style={{ animationDuration: '8s' }} />
                  </div>

                  {/* Layer 3: Sharp Inner Glow */}
                  <div className="absolute -inset-3 rounded-3xl bg-linear-to-r from-purple-500 via-fuchsia-500 to-purple-500 blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Poster */}
                  <div className="relative w-[200px] sm:w-[240px] md:w-[280px] aspect-2/3 rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/50 ring-2 ring-purple-500/40 group-hover:ring-purple-400/60 transition-all duration-300">
                    {show.poster_path ? (
                      <Image
                        src={getImageUrl(show.poster_path, "w500")}
                        alt={show.name}
                        fill
                        className="object-cover"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-linear-to-br from-purple-900/40 to-fuchsia-900/40 flex items-center justify-center">
                        <span className="text-6xl">📺</span>
                      </div>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              {/* Show Info */}
              <div className="flex flex-col justify-center space-y-6">
                <ScrollReveal delay={0.3}>
                  <div className="space-y-4">
                    {/* Title */}
                    <h1 className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
                      {show.name}
                    </h1>

                    {/* Tagline */}
                    {show.tagline && (
                      <p className="text-xl md:text-2xl text-purple-300 italic font-light">
                        "{show.tagline}"
                      </p>
                    )}

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-base md:text-lg">
                      {show.vote_average > 0 && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/20 border border-yellow-500/30">
                          <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                          <span className="font-bold text-yellow-500">
                            {show.vote_average.toFixed(1)}
                          </span>
                          <span className="text-gray-400 text-sm">
                            ({show.vote_count?.toLocaleString()} votes)
                          </span>
                        </div>
                      )}
                      {show.first_air_date && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Calendar className="h-5 w-5" />
                          <span>{new Date(show.first_air_date).getFullYear()}</span>
                        </div>
                      )}
                      {show.episode_run_time && show.episode_run_time.length > 0 && (
                        <div className="flex items-center gap-2 text-gray-300">
                          <Clock className="h-5 w-5" />
                          <span>{formatRuntime(show.episode_run_time[0])}</span>
                        </div>
                      )}
                      {show.status && (
                        <div className={`px-4 py-2 rounded-xl border font-medium text-sm ${getStatusColor(show.status)}`}>
                          {show.status}
                        </div>
                      )}
                    </div>

                    {/* Genres */}
                    {show.genres && show.genres.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {show.genres.map((genre) => (
                          <span
                            key={genre.id}
                            className="px-4 py-2 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm font-medium"
                          >
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Creators & Writers */}
                    <div className="flex flex-wrap gap-6 text-sm">
                      {creators && creators.length > 0 && (
                        <div>
                          <span className="text-gray-400">Created by: </span>
                          <span className="text-white font-medium">
                            {creators.map(c => c.name).join(", ")}
                          </span>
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
                      {show.overview}
                    </p>

                    {/* Cast Tube with Watch Now Button */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      {/* Watch Now Button */}
                      <motion.button
                        onClick={() => openPlayer(currentSeason, 1)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-linear-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all"
                      >
                        <Play className="h-6 w-6 fill-white" />
                        Watch Now
                      </motion.button>

                      {/* Cast Tube */}
                      {show.credits?.cast && show.credits.cast.length > 0 && (
                        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                          <div className="flex -space-x-3">
                            {show.credits.cast.slice(0, 6).map((actor, index) => (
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
                            {show.credits.cast.length > 6 && (
                              <div className="relative h-10 w-10 rounded-full ring-2 ring-[#080310] bg-linear-to-br from-purple-600/60 to-fuchsia-600/60 flex items-center justify-center text-white text-sm font-bold">
                                +{show.credits.cast.length - 6}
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
          {/* Seasons & Episodes Section */}
          {show.seasons && show.seasons.length > 0 && (
            <ScrollReveal>
              <section className="space-y-6">
                {/* Section Header */}
                <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">
                  Seasons & Episodes
                </h2>

                {/* Season Selector with View Toggle */}
                <SeasonSelector
                  seasons={show.seasons}
                  currentSeason={currentSeason}
                  onSeasonChange={handleSeasonChange}
                  viewMode={viewMode}
                  onViewModeChange={handleViewModeChange}
                />

                {/* Episodes Display */}
                <EpisodesDisplay
                  episodes={episodes}
                  displayedEpisodes={displayedEpisodes}
                  viewMode={viewMode}
                  isLoadingSeason={isLoadingSeason}
                  seasonError={seasonError}
                  showId={show.id}
                  currentSeason={currentSeason}
                  hasMoreEpisodes={hasMoreEpisodes}
                  showAllEpisodes={showAllEpisodes}
                  episodesToShow={episodesToShow}
                  setShowAllEpisodes={setShowAllEpisodes}
                  onEpisodeClick={openPlayer}
                />
              </section>
            </ScrollReveal>
          )}

          {/* Production Details Section */}
          {(show.production_countries?.length || show.production_companies?.length || show.networks?.length) && (
            <ScrollReveal delay={0.1}>
              <ProductionDetails show={show} />
            </ScrollReveal>
          )}

          {/* Similar Shows Section */}
          {show.similar?.results && show.similar.results.length > 0 && (
            <ScrollReveal delay={0.2}>
              <SimilarShows show={show} />
            </ScrollReveal>
          )}
        </div>
      </div>

      {/* Episode Player Modal */}
      <EpisodePlayerModal
        isOpen={isPlayerOpen}
        onClose={closePlayer}
        showId={show.id}
        showTitle={show.name}
        season={currentSeason}
        episode={currentEpisode}
        episodeTitle={
          currentSeasonData?.episodes?.find(
            (ep) => ep.episode_number === currentEpisode
          )?.name || `Episode ${currentEpisode}`
        }
        seasons={seasonsWithEpisodes}
        onEpisodeChange={handleEpisodeChange}
      />
    </>
  );
}
