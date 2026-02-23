import { useState, useEffect, useCallback, useRef } from 'react';

interface UseAutoNextOptions {
  /**
   * Current episode duration in seconds
   */
  episodeDuration: number;
  /**
   * Current playback time in seconds
   */
  currentTime: number;
  /**
   * Whether the current episode is the last episode of the season
   */
  isLastEpisodeOfSeason: boolean;
  /**
   * Whether there is a next season available
   */
  hasNextSeason: boolean;
  /**
   * Callback to trigger when auto-next completes
   */
  onAutoNext: () => void;
  /**
   * Time in seconds before episode end to trigger countdown (default: 30)
   */
  triggerTimeSeconds?: number;
}

interface UseAutoNextReturn {
  /**
   * Whether the countdown is currently active
   */
  isCountdownActive: boolean;
  /**
   * Seconds remaining in the countdown
   */
  secondsRemaining: number;
  /**
   * Cancel the auto-next countdown
   */
  cancelCountdown: () => void;
  /**
   * Whether to show the countdown overlay
   */
  shouldShowCountdown: boolean;
}

/**
 * Hook for managing auto-next episode functionality.
 * 
 * Handles:
 * - Countdown timer starting at 30 seconds before episode end
 * - Countdown completion to trigger next episode
 * - Cancel functionality
 * - Season boundary logic (last episode → next season)
 * 
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6
 * 
 * @param options Configuration options
 * @returns Auto-next state and control functions
 */
export function useAutoNext({
  episodeDuration,
  currentTime,
  isLastEpisodeOfSeason,
  hasNextSeason,
  onAutoNext,
  triggerTimeSeconds = 30,
}: UseAutoNextOptions): UseAutoNextReturn {
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(triggerTimeSeconds);
  const [isCancelled, setIsCancelled] = useState(false);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Cancel the auto-next countdown
   * Requirement 5.4: When the user clicks the cancel button, cancel the auto-next functionality
   */
  const cancelCountdown = useCallback(() => {
    setIsCancelled(true);
    setIsCountdownActive(false);
    setSecondsRemaining(triggerTimeSeconds);
    
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  }, [triggerTimeSeconds]);

  /**
   * Determine if countdown should be shown
   * Requirement 5.6: When there is no next season, don't display the countdown overlay
   */
  const shouldShowCountdown = 
    isCountdownActive && 
    !isCancelled && 
    (isLastEpisodeOfSeason ? hasNextSeason : true);

  useEffect(() => {
    // Reset cancelled state when episode changes
    setIsCancelled(false);
  }, [currentTime]);

  useEffect(() => {
    // Requirement 5.1: When an episode reaches 30 seconds before the end, display a countdown overlay
    const timeUntilEnd = episodeDuration - currentTime;
    const shouldTriggerCountdown = 
      timeUntilEnd <= triggerTimeSeconds && 
      timeUntilEnd > 0 && 
      !isCancelled;

    // Don't show countdown if it's the last episode and there's no next season
    // Requirement 5.6: When there is no next season, don't display the countdown overlay
    if (isLastEpisodeOfSeason && !hasNextSeason) {
      return;
    }

    if (shouldTriggerCountdown && !isCountdownActive) {
      // Start countdown
      setIsCountdownActive(true);
      setSecondsRemaining(Math.ceil(timeUntilEnd));

      // Clear any existing interval
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }

      // Start countdown interval
      countdownIntervalRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          const newValue = prev - 1;
          
          // Requirement 5.3: When the countdown reaches 0, automatically load the next episode
          if (newValue <= 0) {
            if (countdownIntervalRef.current) {
              clearInterval(countdownIntervalRef.current);
              countdownIntervalRef.current = null;
            }
            setIsCountdownActive(false);
            onAutoNext();
            return 0;
          }
          
          return newValue;
        });
      }, 1000);
    }

    // Cleanup interval on unmount or when dependencies change
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }
    };
  }, [
    episodeDuration,
    currentTime,
    triggerTimeSeconds,
    isCountdownActive,
    isCancelled,
    isLastEpisodeOfSeason,
    hasNextSeason,
    onAutoNext,
  ]);

  return {
    isCountdownActive,
    secondsRemaining,
    cancelCountdown,
    shouldShowCountdown,
  };
}
