import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Hook for managing player controls visibility with auto-hide functionality.
 * 
 * Controls are shown when mouse moves and automatically hidden after 3.5 seconds
 * of no mouse movement.
 * 
 * @returns {Object} Object containing showControls state and resetTimer function
 * @returns {boolean} showControls - Whether controls should be visible
 * @returns {Function} resetTimer - Function to reset the auto-hide timer
 */
export function usePlayerControls() {
  const [showControls, setShowControls] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = useCallback(() => {
    // Show controls
    setShowControls(true);

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout to hide controls after 3.5 seconds
    timeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3500);
  }, []);

  useEffect(() => {
    // Handle mouse movement to show controls
    const handleMouseMove = () => {
      resetTimer();
    };

    // Add event listener
    window.addEventListener('mousemove', handleMouseMove);

    // Start initial timer
    resetTimer();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [resetTimer]);

  return { showControls, resetTimer };
}
