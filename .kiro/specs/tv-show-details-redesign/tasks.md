# Implementation Plan: TV Show Details Page Redesign

## Overview

This implementation plan breaks down the TV show details page redesign into discrete, incremental coding tasks. Each task builds on previous work, with testing integrated throughout to validate functionality early. The plan follows the design document's architecture and ensures all requirements are met through systematic implementation.

## Tasks

- [x] 1. Extend types and API functions for TV show details
  - Extend `TVShowDetails` type in `src/features/movies/types.ts` to include images, production details, networks, and creators
  - Add `getTVShowDetailsExtended` function to `src/features/movies/api/queries.ts` with append_to_response for images
  - Add `getSeasonDetailsWithCredits` function for season data with credits
  - _Requirements: 9.1, 9.2_

- [-] 1.1 Write property test for API request parameters
  - **Property 21: API Request Parameters**
  - **Validates: Requirements 9.1, 9.2**

- [ ] 2. Create TVShowDetailsContent main component structure
  - [x] 2.1 Create `src/features/tv-shows/components/tv-show-details-content.tsx` as client component
    - Set up component with props interface accepting TVShowDetailsExtended
    - Initialize state for player modal (isOpen, currentSeason, currentEpisode)
    - Initialize state for view mode (grid/list)
    - Add URL parameter parsing for season and episode
    - _Requirements: 1.1, 1.2, 1.3, 10.1, 10.3_

  - [ ] 2.2 Write property test for URL parameter parsing
    - **Property 25: URL Parameter Parsing**
    - **Validates: Requirements 10.3**

  - [x] 2.3 Implement hero section with backdrop and poster
    - Create full-screen backdrop with three-layer gradients (#080310 base)
    - Implement poster card with three-layer neon smoky glow effect (pulsing radial, rotating conic, sharp inner)
    - Use centered grid layout with poster and info side by side
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 2.4 Implement show info panel
    - Display title, tagline, rating, year, status badge
    - Display genres as styled badges
    - Display creators/writers information
    - Display overview text
    - _Requirements: 1.4, 1.5, 1.6_

  - [ ] 2.5 Write property test for show metadata rendering
    - **Property 1: Show Metadata Rendering Completeness**
    - **Validates: Requirements 1.4, 1.5, 1.6**

  - [x] 2.6 Implement cast tube with Watch Now button
    - Display 6 circular cast avatars with -space-x-3 overlap
    - Show +X indicator for additional cast members
    - Position Watch Now button next to cast tube
    - _Requirements: 1.7, 1.8_

  - [ ] 2.7 Write property test for cast display logic
    - **Property 2: Cast Display Logic**
    - **Validates: Requirements 1.7**

- [ ] 3. Checkpoint - Verify hero section renders correctly
  - Ensure all tests pass, ask the user if questions arise.


- [ ] 4. Create seasons and episodes section
  - [x] 4.1 Create season selector component
    - Create `src/features/tv-shows/components/season-selector.tsx`
    - Implement tabs showing season number and episode count
    - Add view toggle buttons (Grid/List) on the right side
    - _Requirements: 2.1, 2.2, 2.3_

  - [ ] 4.2 Write property test for season selector completeness
    - **Property 3: Season Selector Completeness**
    - **Validates: Requirements 2.2**

  - [x] 4.3 Create episode card component
    - Create `src/features/tv-shows/components/episode-card.tsx`
    - Accept viewMode prop ('grid' | 'list')
    - Display episode thumbnail, number badge, title, air date, runtime, rating, overview
    - Add play button overlay on hover
    - Implement grid and list layout variants
    - _Requirements: 2.4, 2.5, 2.6, 2.7_

  - [ ] 4.4 Write property test for view mode conditional rendering
    - **Property 4: View Mode Conditional Rendering**
    - **Validates: Requirements 2.4, 2.5**

  - [ ] 4.5 Write property test for episode card data completeness
    - **Property 5: Episode Card Data Completeness**
    - **Validates: Requirements 2.6, 9.3**

  - [x] 4.6 Integrate episode cards into seasons section
    - Fetch season details when season is selected
    - Render episode cards in grid or list based on viewMode
    - Handle loading and error states
    - _Requirements: 2.4, 2.5, 9.6_

  - [ ] 4.7 Write property test for loading state rendering
    - **Property 23: Loading State Rendering**
    - **Validates: Requirements 9.6**

- [ ] 5. Create production details and similar shows sections
  - [x] 5.1 Implement production details section
    - Display budget, revenue, production countries, companies, networks
    - Use conditional rendering for available data
    - Match movie details page styling with gradient cards
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_

  - [ ] 5.2 Write property test for production details conditional rendering
    - **Property 18: Production Details Conditional Rendering**
    - **Validates: Requirements 7.2, 7.3, 7.4, 7.5, 7.6**

  - [x] 5.3 Implement similar shows section
    - Display "You Might Also Like" header
    - Render 12 similar shows using MovieCard component
    - Create grid layout matching movie details page
    - Link cards to respective TV show detail pages
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [ ] 5.4 Write property test for similar shows limiting
    - **Property 19: Similar Shows Limiting**
    - **Validates: Requirements 8.4**

  - [ ] 5.5 Write property test for similar show navigation links
    - **Property 20: Similar Show Navigation Links**
    - **Validates: Requirements 8.5**

- [ ] 6. Checkpoint - Verify all sections render with data
  - Ensure all tests pass, ask the user if questions arise.


- [ ] 7. Create custom hooks for player functionality
  - [x] 7.1 Create use-player-controls hook
    - Create `src/features/tv-shows/hooks/use-player-controls.ts`
    - Implement auto-hide controls after 3.5s of no mouse movement
    - Implement mouse move detection to show controls
    - Return showControls state and resetTimer function
    - _Requirements: 3.4, 3.5_

  - [ ] 7.2 Write property test for controls auto-hide behavior
    - **Property 8: Controls Auto-Hide Behavior**
    - **Validates: Requirements 3.4, 3.5**

  - [x] 7.3 Create use-episode-player hook
    - Create `src/features/tv-shows/hooks/use-episode-player.ts`
    - Manage current season and episode state
    - Implement navigation functions (next, previous, select)
    - Implement URL parameter updates
    - Handle episode boundaries and season transitions
    - _Requirements: 4.5, 4.7, 4.9, 10.2, 10.4_

  - [ ] 7.4 Write property test for navigation button functionality
    - **Property 12: Navigation Button Functionality**
    - **Validates: Requirements 4.7, 4.9**

  - [ ] 7.5 Write property test for URL parameter updates
    - **Property 24: URL Parameter Updates**
    - **Validates: Requirements 10.2, 10.4**

  - [x] 7.6 Create use-auto-next hook
    - Create `src/features/tv-shows/hooks/use-auto-next.ts`
    - Implement countdown timer starting at 30 seconds before episode end
    - Handle countdown completion to trigger next episode
    - Implement cancel functionality
    - Handle season boundary logic (last episode → next season)
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6_

  - [ ] 7.7 Write property test for auto-next countdown trigger and completion
    - **Property 13: Auto-Next Countdown Trigger and Completion**
    - **Validates: Requirements 5.1, 5.3**

  - [ ] 7.8 Write property test for auto-next cancellation
    - **Property 14: Auto-Next Cancellation**
    - **Validates: Requirements 5.4**

  - [ ] 7.9 Write property test for season boundary auto-next logic
    - **Property 15: Season Boundary Auto-Next Logic**
    - **Validates: Requirements 5.5, 5.6**

- [ ] 8. Create episode player modal component
  - [x] 8.1 Create base modal structure
    - Create `src/features/tv-shows/components/episode-player-modal.tsx`
    - Implement full-screen modal with black background
    - Use AnimatePresence for fade transitions
    - Integrate use-player-controls hook
    - Handle Escape key to close modal
    - _Requirements: 3.1, 3.2, 13.2_

  - [ ] 8.2 Write property test for modal state management
    - **Property 6: Modal State Management**
    - **Validates: Requirements 3.1**

  - [ ] 8.3 Write property test for Escape key modal close
    - **Property 28: Escape Key Modal Close**
    - **Validates: Requirements 13.2**

  - [ ] 8.4 Implement video player with SuperEmbed
    - Generate embed URL using format: https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}
    - Render iframe only when modal is open
    - Set iframe to full width/height with proper aspect ratio
    - _Requirements: 3.3, 12.4_

  - [ ] 8.5 Write property test for SuperEmbed URL generation
    - **Property 7: SuperEmbed URL Generation**
    - **Validates: Requirements 3.3**

  - [ ] 8.6 Write property test for conditional video loading
    - **Property 26: Conditional Video Loading**
    - **Validates: Requirements 12.4**

  - [ ] 8.5 Implement top controls bar
    - Create top bar with close button (left), episode info (center), fullscreen button (right)
    - Implement fullscreen API integration
    - Add fade in/out based on showControls state
    - _Requirements: 4.1_


- [ ] 9. Create episode selector overlay component
  - [ ] 9.1 Create episode selector overlay
    - Create `src/features/tv-shows/components/episode-selector-overlay.tsx`
    - Display scrollable list of all episodes in current season
    - Highlight current episode
    - Handle episode selection to switch without closing modal
    - Add backdrop click to close overlay
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

  - [ ] 9.2 Write property test for episode selector overlay state
    - **Property 9: Episode Selector Overlay State**
    - **Validates: Requirements 4.3, 4.4**

  - [ ] 9.3 Write property test for episode navigation without modal close
    - **Property 10: Episode Navigation Without Modal Close**
    - **Validates: Requirements 4.5**

  - [ ] 9.4 Add episode selector button to player controls
    - Add button to controls bar to toggle episode selector overlay
    - Position appropriately in controls layout
    - _Requirements: 4.2_

  - [ ] 9.5 Implement previous and next episode buttons
    - Add Previous Episode button (conditional on episode > 1)
    - Add Next Episode button (conditional on episode < total)
    - Wire buttons to use-episode-player hook navigation functions
    - _Requirements: 4.6, 4.7, 4.8, 4.9_

  - [ ] 9.6 Write property test for navigation button visibility
    - **Property 11: Navigation Button Visibility**
    - **Validates: Requirements 4.6, 4.8**

- [ ] 10. Create auto-next countdown component
  - [ ] 10.1 Create countdown overlay component
    - Create `src/features/tv-shows/components/auto-next-countdown.tsx`
    - Display countdown timer with "Next episode in X seconds" text
    - Show next episode title preview
    - Add cancel button
    - Handle season boundary messaging (next season option)
    - Position at bottom of player
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [ ] 10.2 Integrate countdown into player modal
    - Use use-auto-next hook in player modal
    - Conditionally render countdown overlay based on hook state
    - Wire cancel button to hook's cancel function
    - Wire countdown completion to episode navigation
    - _Requirements: 5.1, 5.3, 5.4, 5.6_

- [ ] 11. Implement skip intro feature (optional)
  - [ ] 11.1 Create skip intro button component
    - Create `src/features/tv-shows/components/skip-intro-button.tsx`
    - Display button with "Skip Intro" text
    - Position in player controls area
    - _Requirements: 6.2_

  - [ ] 11.2 Implement intro timing detection and button visibility
    - Add intro timing to episode data model (startSeconds, endSeconds)
    - Show button when playback time is within intro range
    - Hide button when outside intro range
    - _Requirements: 6.1, 6.2, 6.3_

  - [ ] 11.3 Write property test for skip intro button visibility
    - **Property 16: Skip Intro Button Visibility**
    - **Validates: Requirements 6.1, 6.2, 6.3**

  - [ ] 11.4 Implement skip functionality
    - Wire button click to seek video to intro end time
    - _Requirements: 6.4_

  - [ ] 11.5 Write property test for skip intro functionality
    - **Property 17: Skip Intro Functionality**
    - **Validates: Requirements 6.4**

- [ ] 12. Checkpoint - Verify player modal with all features
  - Ensure all tests pass, ask the user if questions arise.


- [ ] 13. Update TV show page to use new component
  - [ ] 13.1 Modify `src/app/(main)/tv/[id]/page.tsx`
    - Replace existing implementation with TVShowDetailsContent component
    - Pass extended TV show details as props
    - Parse URL search params for season and episode
    - Pass initial season/episode to component if present
    - Update metadata generation to use extended details
    - _Requirements: 1.1, 10.1, 10.3_

  - [ ] 13.2 Handle error states in page component
    - Implement try-catch for API calls
    - Return error UI for failed requests
    - Use Next.js notFound() for 404 errors
    - _Requirements: 9.5_

  - [ ] 13.3 Write property test for error state rendering
    - **Property 22: Error State Rendering**
    - **Validates: Requirements 9.5**

- [ ] 14. Implement accessibility features
  - [ ] 14.1 Add keyboard navigation support
    - Ensure all interactive elements have proper tabIndex
    - Add keyboard event handlers for Enter/Space on custom elements
    - Implement focus management in modal (trap focus)
    - _Requirements: 13.1_

  - [ ] 14.2 Write property test for keyboard navigation support
    - **Property 27: Keyboard Navigation Support**
    - **Validates: Requirements 13.1**

  - [ ] 14.3 Add ARIA labels and attributes
    - Add aria-label to buttons without visible text
    - Add aria-labelledby to complex components
    - Add role attributes where appropriate
    - Add aria-hidden to decorative elements
    - _Requirements: 13.3_

  - [ ] 14.4 Write property test for ARIA labels completeness
    - **Property 29: ARIA Labels Completeness**
    - **Validates: Requirements 13.3**

  - [ ] 14.5 Add alt text to all images
    - Ensure all Image components have descriptive alt props
    - Use empty alt for decorative images
    - _Requirements: 13.5_

  - [ ] 14.6 Write property test for image alt text completeness
    - **Property 30: Image Alt Text Completeness**
    - **Validates: Requirements 13.5**

- [ ] 15. Implement performance optimizations
  - [ ] 15.1 Add lazy loading for episode thumbnails
    - Set loading="lazy" on episode thumbnail images
    - Implement intersection observer for below-fold content
    - _Requirements: 12.2_

  - [ ] 15.2 Optimize component rendering
    - Use React.memo for episode cards
    - Implement useMemo for expensive computations
    - Use useCallback for event handlers passed to children
    - _Requirements: 12.5_

  - [ ] 15.3 Implement data caching
    - Cache season details in component state Map
    - Avoid refetching already loaded seasons
    - _Requirements: 12.3_

- [ ] 16. Add responsive design adjustments
  - [ ] 16.1 Implement mobile-specific layouts
    - Adjust hero section for mobile (stack poster and info)
    - Make season selector horizontally scrollable on mobile
    - Adjust episode card grid columns for different breakpoints
    - Make cast tube horizontally scrollable
    - _Requirements: 11.1, 11.3, 11.4, 11.5_

  - [ ] 16.2 Optimize player modal for mobile
    - Adjust controls size and spacing for touch targets
    - Ensure fullscreen works on mobile devices
    - _Requirements: 11.2_

- [ ] 17. Write unit tests for components and hooks
  - [ ] 17.1 Write unit tests for TVShowDetailsContent
    - Test component renders with valid show data
    - Test Watch Now button opens modal
    - Test season selection updates displayed episodes
    - Test view mode toggle switches layouts

  - [ ] 17.2 Write unit tests for EpisodePlayerModal
    - Test modal opens and closes correctly
    - Test Escape key closes modal
    - Test fullscreen button functionality
    - Test error message display

  - [ ] 17.3 Write unit tests for episode navigation
    - Test previous button disabled on first episode
    - Test next button disabled on last episode
    - Test episode selector displays all episodes
    - Test clicking episode in selector switches episode

  - [ ] 17.4 Write unit tests for auto-next feature
    - Test countdown appears at correct time
    - Test cancel button stops auto-next
    - Test countdown completion triggers next episode
    - Test season boundary handling

  - [ ] 17.5 Write unit tests for hooks
    - Test use-player-controls auto-hide behavior
    - Test use-episode-player navigation functions
    - Test use-auto-next countdown logic

- [ ] 18. Final checkpoint - End-to-end verification
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- The implementation follows the existing movie details page patterns for consistency
- All styling should match the movie details page exactly (three-layer gradients, neon glow effects)
- SuperEmbed is used for video playback as specified in requirements
