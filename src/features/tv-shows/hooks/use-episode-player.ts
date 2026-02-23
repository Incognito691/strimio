import { useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface UseEpisodePlayerOptions {
  showId: number;
  totalEpisodes: number;
  totalSeasons: number;
  getEpisodeCountForSeason: (seasonNumber: number) => number;
}

interface UseEpisodePlayerReturn {
  currentSeason: number;
  currentEpisode: number;
  setCurrentSeason: (season: number) => void;
  setCurrentEpisode: (episode: number) => void;
  goToNextEpisode: () => void;
  goToPreviousEpisode: () => void;
  selectEpisode: (season: number, episode: number) => void;
  canGoToNext: boolean;
  canGoToPrevious: boolean;
}

/**
 * Hook for managing episode player state and navigation.
 * 
 * Handles:
 * - Current season and episode state
 * - Navigation functions (next, previous, select)
 * - URL parameter updates
 * - Episode boundaries and season transitions
 * 
 * @param options Configuration options
 * @param options.showId - The TV show ID
 * @param options.totalEpisodes - Total episodes in current season
 * @param options.totalSeasons - Total number of seasons
 * @param options.getEpisodeCountForSeason - Function to get episode count for a specific season
 * @returns Episode player state and navigation functions
 */
export function useEpisodePlayer({
  showId,
  totalEpisodes,
  totalSeasons,
  getEpisodeCountForSeason,
}: UseEpisodePlayerOptions): UseEpisodePlayerReturn {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse initial values from URL or default to season 1, episode 1
  const initialSeason = parseInt(searchParams.get('s') || '1', 10);
  const initialEpisode = parseInt(searchParams.get('e') || '1', 10);

  const [currentSeason, setCurrentSeasonState] = useState<number>(
    !isNaN(initialSeason) && initialSeason > 0 ? initialSeason : 1
  );
  const [currentEpisode, setCurrentEpisodeState] = useState<number>(
    !isNaN(initialEpisode) && initialEpisode > 0 ? initialEpisode : 1
  );

  /**
   * Update URL with current season and episode parameters
   */
  const updateURL = useCallback((season: number, episode: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('s', season.toString());
    params.set('e', episode.toString());
    router.push(`/tv/${showId}?${params.toString()}`, { scroll: false });
  }, [showId, router, searchParams]);

  /**
   * Set current season and update URL
   */
  const setCurrentSeason = useCallback((season: number) => {
    if (season < 1 || season > totalSeasons) {
      console.warn('Invalid season number:', season);
      return;
    }
    setCurrentSeasonState(season);
    updateURL(season, currentEpisode);
  }, [totalSeasons, currentEpisode, updateURL]);

  /**
   * Set current episode and update URL
   */
  const setCurrentEpisode = useCallback((episode: number) => {
    if (episode < 1 || episode > totalEpisodes) {
      console.warn('Invalid episode number:', episode);
      return;
    }
    setCurrentEpisodeState(episode);
    updateURL(currentSeason, episode);
  }, [totalEpisodes, currentSeason, updateURL]);

  /**
   * Navigate to the next episode
   * Handles season transitions when reaching the last episode of a season
   */
  const goToNextEpisode = useCallback(() => {
    // Check if there's a next episode in the current season
    if (currentEpisode < totalEpisodes) {
      const nextEpisode = currentEpisode + 1;
      setCurrentEpisodeState(nextEpisode);
      updateURL(currentSeason, nextEpisode);
    } 
    // Check if there's a next season
    else if (currentSeason < totalSeasons) {
      const nextSeason = currentSeason + 1;
      const nextSeasonEpisodeCount = getEpisodeCountForSeason(nextSeason);
      
      if (nextSeasonEpisodeCount > 0) {
        setCurrentSeasonState(nextSeason);
        setCurrentEpisodeState(1);
        updateURL(nextSeason, 1);
      }
    }
  }, [currentEpisode, currentSeason, totalEpisodes, totalSeasons, getEpisodeCountForSeason, updateURL]);

  /**
   * Navigate to the previous episode
   * Handles season transitions when reaching the first episode of a season
   */
  const goToPreviousEpisode = useCallback(() => {
    // Check if there's a previous episode in the current season
    if (currentEpisode > 1) {
      const prevEpisode = currentEpisode - 1;
      setCurrentEpisodeState(prevEpisode);
      updateURL(currentSeason, prevEpisode);
    }
    // Check if there's a previous season
    else if (currentSeason > 1) {
      const prevSeason = currentSeason - 1;
      const prevSeasonEpisodeCount = getEpisodeCountForSeason(prevSeason);
      
      if (prevSeasonEpisodeCount > 0) {
        setCurrentSeasonState(prevSeason);
        setCurrentEpisodeState(prevSeasonEpisodeCount);
        updateURL(prevSeason, prevSeasonEpisodeCount);
      }
    }
  }, [currentEpisode, currentSeason, getEpisodeCountForSeason, updateURL]);

  /**
   * Select a specific episode
   * Validates the episode number and updates state and URL
   */
  const selectEpisode = useCallback((season: number, episode: number) => {
    // Validate season
    if (season < 1 || season > totalSeasons) {
      console.warn('Invalid season number:', season);
      return;
    }

    // Get episode count for the target season
    const episodeCount = getEpisodeCountForSeason(season);
    
    // Validate episode
    if (episode < 1 || episode > episodeCount) {
      console.warn('Invalid episode number:', episode);
      return;
    }

    setCurrentSeasonState(season);
    setCurrentEpisodeState(episode);
    updateURL(season, episode);
  }, [totalSeasons, getEpisodeCountForSeason, updateURL]);

  /**
   * Check if we can navigate to the next episode
   */
  const canGoToNext = currentEpisode < totalEpisodes || currentSeason < totalSeasons;

  /**
   * Check if we can navigate to the previous episode
   */
  const canGoToPrevious = currentEpisode > 1 || currentSeason > 1;

  return {
    currentSeason,
    currentEpisode,
    setCurrentSeason,
    setCurrentEpisode,
    goToNextEpisode,
    goToPreviousEpisode,
    selectEpisode,
    canGoToNext,
    canGoToPrevious,
  };
}
