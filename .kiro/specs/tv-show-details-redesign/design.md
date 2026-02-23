# Design Document: TV Show Details Page Redesign

## Overview

This design document outlines the comprehensive redesign of the TV show details page to match the visual styling of the movie details page while incorporating TV-specific features. The redesign focuses on creating a seamless viewing experience with intuitive episode navigation, auto-next functionality, and advanced playback controls.

The implementation will leverage existing components and patterns from the movie details page, ensuring visual consistency across the platform. Key additions include a sophisticated episode player modal with auto-next capabilities, season/episode browsing with multiple view modes, and URL-based state management for shareable episode links.

### Key Design Principles

1. **Visual Consistency**: Match the movie details page styling exactly, including the three-layer gradient backdrop and neon smoky glow effect
2. **Progressive Enhancement**: Build on existing patterns and components where possible
3. **Performance First**: Lazy load content, optimize images, and minimize client-side JavaScript
4. **Accessibility**: Ensure keyboard navigation and screen reader support throughout
5. **Mobile Responsive**: Adapt layouts gracefully across all screen sizes


## Architecture

### Component Hierarchy

```
TVShowDetailsPage (Server Component)
├── TVShowDetailsContent (Client Component)
│   ├── HeroSection
│   │   ├── BackdropWithGradients
│   │   ├── PosterWithNeonGlow
│   │   └── ShowInfoPanel
│   │       ├── TitleAndMetadata
│   │       ├── GenresList
│   │       ├── CreatorsAndWriters
│   │       ├── Overview
│   │       └── CastTubeWithWatchButton
│   ├── SeasonsAndEpisodesSection
│   │   ├── SectionHeader
│   │   ├── SeasonSelector (Tabs)
│   │   ├── ViewToggle (Grid/List)
│   │   └── EpisodeGrid/EpisodeList
│   │       └── EpisodeCard[]
│   ├── ProductionDetailsSection
│   ├── SimilarShowsSection
│   └── EpisodePlayerModal (Conditional)
│       ├── VideoPlayer (iframe)
│       ├── ControlsOverlay
│       │   ├── TopBar
│       │   │   ├── CloseButton
│       │   │   ├── EpisodeInfo
│       │   │   └── FullscreenButton
│       │   ├── EpisodeSelector
│       │   ├── PreviousEpisodeButton
│       │   ├── NextEpisodeButton
│       │   └── SkipIntroButton (Optional)
│       └── AutoNextCountdown (Conditional)
```

### Data Flow

1. **Server-Side Rendering**: Initial page load fetches TV show details, credits, and similar shows
2. **URL State Management**: Season and episode parameters in URL control player state
3. **Client-Side Interactivity**: Modal, controls, and episode switching handled client-side
4. **Lazy Loading**: Episode thumbnails and season details loaded on-demand

### File Structure

```
src/
├── app/(main)/tv/[id]/
│   └── page.tsx (Server Component - Entry Point)
├── features/
│   ├── tv-shows/
│   │   ├── components/
│   │   │   ├── tv-show-details-content.tsx (Main Client Component)
│   │   │   ├── episode-player-modal.tsx (Player Modal)
│   │   │   ├── episode-card.tsx (Episode Display)
│   │   │   ├── episode-selector-overlay.tsx (Episode List in Modal)
│   │   │   ├── auto-next-countdown.tsx (Countdown Overlay)
│   │   │   └── season-selector.tsx (Season Tabs)
│   │   └── hooks/
│   │       ├── use-episode-player.ts (Player State Management)
│   │       ├── use-auto-next.ts (Auto-next Logic)
│   │       └── use-player-controls.ts (Controls Visibility)
│   └── movies/
│       ├── types.ts (Shared Types - Extend for TV)
│       └── api/queries.ts (API Functions)
```


## Components and Interfaces

### TVShowDetailsContent Component

**Purpose**: Main client component that orchestrates the entire TV show details page.

**Props**:
```typescript
interface TVShowDetailsContentProps {
  show: TVShowDetails;
  initialSeason?: number;
  initialEpisode?: number;
}
```

**State**:
- `isPlayerOpen: boolean` - Controls modal visibility
- `currentSeason: number` - Active season number
- `currentEpisode: number` - Active episode number
- `viewMode: 'grid' | 'list'` - Episode display mode
- `seasonData: Map<number, Season>` - Cached season details

**Responsibilities**:
- Render hero section with backdrop and poster
- Manage season/episode selection
- Control player modal state
- Handle URL parameter updates

### EpisodePlayerModal Component

**Purpose**: Full-screen modal for video playback with advanced controls.

**Props**:
```typescript
interface EpisodePlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  showId: number;
  showTitle: string;
  season: number;
  episode: number;
  episodeTitle: string;
  totalEpisodes: number;
  hasNextSeason: boolean;
  onEpisodeChange: (season: number, episode: number) => void;
}
```

**State**:
- `showControls: boolean` - Controls visibility
- `showEpisodeSelector: boolean` - Episode list overlay
- `showAutoNext: boolean` - Auto-next countdown
- `countdown: number` - Seconds until auto-next
- `isFullscreen: boolean` - Fullscreen state

**Key Features**:
- Auto-hide controls after 3.5s of inactivity
- Mouse movement detection to show controls
- Keyboard shortcuts (Escape to close, arrow keys for navigation)
- Fullscreen API integration

### EpisodeCard Component

**Purpose**: Display individual episode information with thumbnail and metadata.

**Props**:
```typescript
interface EpisodeCardProps {
  episode: Episode;
  showId: number;
  seasonNumber: number;
  viewMode: 'grid' | 'list';
  onClick: () => void;
}
```

**Rendering**:
- **Grid Mode**: Compact card with thumbnail, episode number badge, title, and rating
- **List Mode**: Horizontal layout with larger thumbnail, full metadata, and truncated overview

### EpisodeSelectorOverlay Component

**Purpose**: In-modal episode list for quick navigation.

**Props**:
```typescript
interface EpisodeSelectorOverlayProps {
  episodes: Episode[];
  currentEpisode: number;
  onSelect: (episodeNumber: number) => void;
  onClose: () => void;
}
```

**Features**:
- Scrollable list of episodes
- Highlight current episode
- Click to switch without closing modal
- Backdrop click to close

### AutoNextCountdown Component

**Purpose**: Display countdown and controls for auto-next functionality.

**Props**:
```typescript
interface AutoNextCountdownProps {
  secondsRemaining: number;
  nextEpisodeTitle: string;
  isLastEpisodeOfSeason: boolean;
  nextSeasonNumber?: number;
  onCancel: () => void;
  onConfirm: () => void;
}
```

**Rendering**:
- Overlay at bottom of player
- Countdown timer
- Next episode preview
- Cancel button
- Auto-confirm at 0 seconds


## Data Models

### Extended Types

The following types extend the existing `src/features/movies/types.ts`:

```typescript
// Extended TVShowDetails to include images
export interface TVShowDetailsExtended extends TVShowDetails {
  images?: {
    backdrops: Array<{ 
      file_path: string; 
      width: number; 
      height: number; 
      aspect_ratio: number; 
    }>;
    posters: Array<{ 
      file_path: string; 
      width: number; 
      height: number; 
      aspect_ratio: number; 
    }>;
  };
  production_countries?: Array<{ iso_3166_1: string; name: string }>;
  production_companies?: Array<{ id: number; name: string; logo_path: string | null }>;
  networks?: Array<{ id: number; name: string; logo_path: string | null }>;
  created_by?: Array<{ id: number; name: string; profile_path: string | null }>;
}

// Episode with additional metadata
export interface EpisodeExtended extends Episode {
  crew?: Crew[];
  guest_stars?: Cast[];
}

// Player state for URL management
export interface PlayerState {
  season: number | null;
  episode: number | null;
  isPlaying: boolean;
}

// Auto-next configuration
export interface AutoNextConfig {
  enabled: boolean;
  triggerTimeSeconds: number; // Default: 30
  countdownDuration: number; // Default: 30
}

// Skip intro timing (future feature)
export interface IntroTiming {
  startSeconds: number;
  endSeconds: number;
}
```

### API Extensions

Add to `src/features/movies/api/queries.ts`:

```typescript
getTVShowDetailsExtended: (id: number) =>
  apiClient.get<TVShowDetailsExtended>(`/tv/${id}`, {
    params: {
      ...defaultParams,
      append_to_response: "credits,videos,similar,images,content_ratings",
      include_image_language: "en,null",
    },
  }),

getSeasonDetailsWithCredits: (tvId: number, seasonNumber: number) =>
  apiClient.get<Season>(`/tv/${tvId}/season/${seasonNumber}`, {
    params: {
      ...defaultParams,
      append_to_response: "credits",
    },
  }),
```

### State Management

**URL Parameters**:
- `s`: Season number (integer)
- `e`: Episode number (integer)

**Local Storage** (Optional for future enhancements):
- `autoNextEnabled`: boolean
- `preferredViewMode`: 'grid' | 'list'
- `watchProgress`: Map of show/episode to timestamp


## Correctness Properties

A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.

### Property 1: Show Metadata Rendering Completeness

*For any* valid TV show with metadata fields (title, tagline, rating, year, status, genres, creators, writers, overview), the rendered page output should contain all non-null metadata fields.

**Validates: Requirements 1.4, 1.5, 1.6**

### Property 2: Cast Display Logic

*For any* TV show with cast members, if the cast count is greater than 6, the rendered output should display exactly 6 avatars plus a "+X" indicator where X equals (total cast - 6), and if the cast count is 6 or fewer, all cast members should be displayed without a "+X" indicator.

**Validates: Requirements 1.7**

### Property 3: Season Selector Completeness

*For any* TV show with seasons, each season in the selector should display both the season number and the episode count.

**Validates: Requirements 2.2**

### Property 4: View Mode Conditional Rendering

*For any* episode list, when viewMode is 'grid', the rendered output should use grid layout classes, and when viewMode is 'list', the rendered output should use list layout classes.

**Validates: Requirements 2.4, 2.5**

### Property 5: Episode Card Data Completeness

*For any* episode with metadata (thumbnail, number, title, air date, runtime, rating, overview), the rendered episode card should contain all available metadata fields.

**Validates: Requirements 2.6, 9.3**

### Property 6: Modal State Management

*For any* player modal, calling the open function should set the modal state to open (isOpen = true), and calling the close function should set the modal state to closed (isOpen = false).

**Validates: Requirements 3.1**

### Property 7: SuperEmbed URL Generation

*For any* valid combination of showId (positive integer), season (positive integer), and episode (positive integer), the generated embed URL should match the format: `https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}`.

**Validates: Requirements 3.3**

### Property 8: Controls Auto-Hide Behavior

*For any* player modal, when no mouse movement occurs for 3.5 seconds, the showControls state should be set to false, and when mouse movement is detected, the showControls state should be set to true.

**Validates: Requirements 3.4, 3.5**

### Property 9: Episode Selector Overlay State

*For any* player modal, clicking the episode selector button should set the showEpisodeSelector state to true, and the overlay should display all episodes from the current season.

**Validates: Requirements 4.3, 4.4**

### Property 10: Episode Navigation Without Modal Close

*For any* episode in the selector overlay, clicking that episode should update the currentEpisode state to the selected episode number while keeping the modal isOpen state as true.

**Validates: Requirements 4.5**

### Property 11: Navigation Button Visibility

*For any* episode in a season, the Previous Episode button should be visible if and only if the episode number is greater than 1, and the Next Episode button should be visible if and only if the episode number is less than the total episode count.

**Validates: Requirements 4.6, 4.8**

### Property 12: Navigation Button Functionality

*For any* current episode number N in a season, clicking the Previous Episode button should set the current episode to N-1, and clicking the Next Episode button should set the current episode to N+1.

**Validates: Requirements 4.7, 4.9**

### Property 13: Auto-Next Countdown Trigger and Completion

*For any* episode with duration D, when the video playback time reaches (D - 30) seconds, the countdown overlay should become visible, and when the countdown reaches 0 seconds, the episode change function should be called with the next episode number.

**Validates: Requirements 5.1, 5.3**

### Property 14: Auto-Next Cancellation

*For any* active countdown, clicking the cancel button should set the countdown state to inactive and prevent the automatic episode change.

**Validates: Requirements 5.4**

### Property 15: Season Boundary Auto-Next Logic

*For any* episode that is the last episode of a season, if a next season exists, the countdown overlay should offer to play the next season's first episode, and if no next season exists, the countdown overlay should not be displayed.

**Validates: Requirements 5.5, 5.6**

### Property 16: Skip Intro Button Visibility

*For any* episode with intro timing data (startSeconds, endSeconds), the Skip Intro button should be visible when the video playback time is between startSeconds and endSeconds (inclusive), and hidden otherwise.

**Validates: Requirements 6.1, 6.2, 6.3**

### Property 17: Skip Intro Functionality

*For any* episode with intro timing, clicking the Skip Intro button should call the video seek function with the intro endSeconds value.

**Validates: Requirements 6.4**

### Property 18: Production Details Conditional Rendering

*For any* TV show, production details (budget, revenue, countries, companies, networks) should be rendered if and only if the corresponding data field is present and non-empty in the show data.

**Validates: Requirements 7.2, 7.3, 7.4, 7.5, 7.6**

### Property 19: Similar Shows Limiting

*For any* TV show with similar shows data, regardless of the number of similar shows returned by the API, exactly 12 (or fewer if less than 12 are available) similar shows should be rendered in the grid.

**Validates: Requirements 8.4**

### Property 20: Similar Show Navigation Links

*For any* similar show card with id X, the card should have an href attribute equal to `/tv/${X}`.

**Validates: Requirements 8.5**

### Property 21: API Request Parameters

*For any* TV show details request, the API call should include the append_to_response parameter with values "credits,videos,similar,images", and for any season details request with showId S and seasonNumber N, the API endpoint should be `/tv/${S}/season/${N}`.

**Validates: Requirements 9.1, 9.2**

### Property 22: Error State Rendering

*For any* API request that throws an error, the component should render an error message in the output.

**Validates: Requirements 9.5**

### Property 23: Loading State Rendering

*For any* component with isLoading state, when isLoading is true, a loading indicator should be present in the rendered output.

**Validates: Requirements 9.6**

### Property 24: URL Parameter Updates

*For any* episode change from (season S1, episode E1) to (season S2, episode E2), the URL should be updated to include query parameters `?s=${S2}&e=${E2}` without triggering a full page navigation.

**Validates: Requirements 10.2, 10.4**

### Property 25: URL Parameter Parsing

*For any* URL with query parameters `?s=X&e=Y` where X and Y are valid integers, the player modal should open with season set to X and episode set to Y.

**Validates: Requirements 10.3**

### Property 26: Conditional Video Loading

*For any* player modal, the video iframe element should only be present in the DOM when the modal isOpen state is true.

**Validates: Requirements 12.4**

### Property 27: Keyboard Navigation Support

*For any* interactive element (buttons, links, cards), the element should have either a tabIndex attribute or be a naturally focusable element, and should have keyboard event handlers for Enter/Space keys.

**Validates: Requirements 13.1**

### Property 28: Escape Key Modal Close

*For any* open player modal, pressing the Escape key should call the modal close function.

**Validates: Requirements 13.2**

### Property 29: ARIA Labels Completeness

*For any* interactive element without visible text content, the element should have an aria-label or aria-labelledby attribute.

**Validates: Requirements 13.3**

### Property 30: Image Alt Text Completeness

*For any* Image component in the page, the component should have a non-empty alt prop.

**Validates: Requirements 13.5**


## Error Handling

### API Error Handling

**Strategy**: Graceful degradation with user-friendly error messages.

**Implementation**:
```typescript
try {
  const show = await moviesApi.getTVShowDetailsExtended(showId);
  return show;
} catch (error) {
  console.error('Failed to fetch TV show details:', error);
  // Return error state to component
  return { error: 'Failed to load show details. Please try again.' };
}
```

**Error Scenarios**:
1. **Network Failure**: Display "Unable to connect. Please check your internet connection."
2. **404 Not Found**: Redirect to 404 page using Next.js `notFound()`
3. **Invalid Show ID**: Validate ID format before API call, redirect if invalid
4. **Season/Episode Not Found**: Display "Episode not available" message in player
5. **Rate Limiting**: Display "Too many requests. Please wait a moment."

### Player Error Handling

**SuperEmbed Failures**:
- Display error message overlay in player
- Provide "Try Again" button to reload iframe
- Log error details for debugging

**Video Playback Issues**:
- Detect iframe load errors
- Show fallback message: "Video unavailable. Try a different source."
- Provide link to external player if available

### State Management Errors

**Invalid Episode Navigation**:
```typescript
const navigateToEpisode = (episodeNumber: number) => {
  if (episodeNumber < 1 || episodeNumber > totalEpisodes) {
    console.warn('Invalid episode number:', episodeNumber);
    return; // Don't update state
  }
  setCurrentEpisode(episodeNumber);
};
```

**URL Parameter Validation**:
```typescript
const parseEpisodeParams = (searchParams: URLSearchParams) => {
  const season = parseInt(searchParams.get('s') || '');
  const episode = parseInt(searchParams.get('e') || '');
  
  if (isNaN(season) || isNaN(episode) || season < 1 || episode < 1) {
    return null; // Invalid params, don't open player
  }
  
  return { season, episode };
};
```

### User Feedback

**Loading States**:
- Skeleton loaders for episode cards
- Spinner for season data fetching
- Progress indicator for player loading

**Success Feedback**:
- Smooth transitions when switching episodes
- Visual confirmation of episode selection

**Error Recovery**:
- Retry buttons for failed requests
- Clear error messages with actionable steps
- Fallback to cached data when available


## Testing Strategy

### Dual Testing Approach

This feature requires both unit tests and property-based tests to ensure comprehensive coverage:

- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property tests**: Verify universal properties across all inputs

Both testing approaches are complementary and necessary. Unit tests focus on concrete scenarios and integration points, while property tests validate that correctness properties hold across a wide range of generated inputs.

### Property-Based Testing

**Library**: Use `@fast-check/vitest` for TypeScript/React property-based testing

**Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `Feature: tv-show-details-redesign, Property {number}: {property_text}`

**Example Property Test**:
```typescript
import { test } from 'vitest';
import fc from 'fast-check';

// Feature: tv-show-details-redesign, Property 7: SuperEmbed URL Generation
test('SuperEmbed URL generation follows correct format', () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 999999 }), // showId
      fc.integer({ min: 1, max: 20 }),     // season
      fc.integer({ min: 1, max: 50 }),     // episode
      (showId, season, episode) => {
        const url = generateEmbedUrl(showId, season, episode);
        const expected = `https://multiembed.mov/?video_id=${showId}&tmdb=1&s=${season}&e=${episode}`;
        expect(url).toBe(expected);
      }
    ),
    { numRuns: 100 }
  );
});
```

**Property Test Coverage**:
- Property 2: Cast display logic with various cast sizes
- Property 4: View mode rendering with random episode lists
- Property 5: Episode card data completeness
- Property 7: URL generation with random IDs
- Property 11: Navigation button visibility logic
- Property 12: Navigation button state updates
- Property 13: Auto-next countdown timing
- Property 15: Season boundary logic
- Property 16: Skip intro button visibility timing
- Property 19: Similar shows limiting
- Property 24: URL parameter updates
- Property 27: Keyboard navigation attributes

### Unit Testing

**Focus Areas**:
- Component rendering with specific props
- User interaction handlers (clicks, keyboard events)
- Edge cases (empty data, missing fields)
- Error boundaries and error states
- Integration between components

**Example Unit Tests**:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { EpisodePlayerModal } from './episode-player-modal';

describe('EpisodePlayerModal', () => {
  it('should close modal when Escape key is pressed', () => {
    const onClose = vi.fn();
    render(
      <EpisodePlayerModal
        isOpen={true}
        onClose={onClose}
        showId={123}
        season={1}
        episode={1}
        // ... other props
      />
    );
    
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('should display error message when episode is not found', () => {
    render(
      <EpisodePlayerModal
        isOpen={true}
        error="Episode not found"
        // ... other props
      />
    );
    
    expect(screen.getByText(/episode not found/i)).toBeInTheDocument();
  });

  it('should render Watch Now button', () => {
    render(<TVShowDetailsContent show={mockShow} />);
    expect(screen.getByRole('button', { name: /watch now/i })).toBeInTheDocument();
  });
});
```

**Unit Test Coverage**:
- Modal open/close behavior
- Episode navigation (previous/next)
- Auto-next countdown cancellation
- Error message display
- Loading state indicators
- Accessibility attributes
- URL parameter parsing
- Season selector tab switching

### Integration Testing

**Key Integration Points**:
1. **Page → API**: Verify data fetching and error handling
2. **URL → Player**: Test URL parameter parsing and modal opening
3. **Player → URL**: Test URL updates during episode navigation
4. **Episode Selection → Player**: Test episode switching flow
5. **Auto-next → Navigation**: Test automatic episode progression

### Visual Regression Testing (Optional)

**Tools**: Chromatic or Percy for visual diffs

**Test Cases**:
- Hero section with backdrop and poster glow
- Episode grid vs list view layouts
- Player modal controls visibility
- Auto-next countdown overlay
- Mobile responsive layouts

### Performance Testing

**Metrics to Monitor**:
- Initial page load time (< 2s)
- Time to interactive (< 3s)
- Episode thumbnail lazy loading
- Modal open/close animation performance
- Memory usage during extended playback

**Tools**: Lighthouse, WebPageTest, Chrome DevTools Performance

### Accessibility Testing

**Automated Tools**:
- axe-core for WCAG compliance
- eslint-plugin-jsx-a11y for static analysis

**Manual Testing**:
- Keyboard navigation through all interactive elements
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Focus management in modal
- Color contrast verification

### Test Organization

```
src/features/tv-shows/
├── components/
│   ├── __tests__/
│   │   ├── tv-show-details-content.test.tsx
│   │   ├── episode-player-modal.test.tsx
│   │   ├── episode-card.test.tsx
│   │   └── auto-next-countdown.test.tsx
│   └── __property-tests__/
│       ├── url-generation.property.test.ts
│       ├── navigation-logic.property.test.ts
│       ├── cast-display.property.test.ts
│       └── episode-rendering.property.test.ts
└── hooks/
    └── __tests__/
        ├── use-episode-player.test.ts
        ├── use-auto-next.test.ts
        └── use-player-controls.test.ts
```

### Continuous Integration

**Pre-commit**:
- Run unit tests
- Run linting and type checking

**CI Pipeline**:
- Run all unit tests
- Run all property tests (100 iterations each)
- Run accessibility tests
- Generate coverage report (target: >80%)
- Run visual regression tests (on main branch)

