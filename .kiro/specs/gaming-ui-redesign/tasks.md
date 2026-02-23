# Implementation Plan: Gaming UI Redesign

## Overview

This implementation plan transforms the movie streaming website into a gaming-themed platform with modern UI improvements. The approach follows an incremental strategy: first establishing the gaming theme foundation, then implementing the shadcn sidebar with auto-hide behavior, adding animations and scroll effects, ensuring responsive design, and finally implementing accessibility features. Each step builds on the previous work and includes testing to validate correctness early.

## Tasks

- [ ] 1. Set up gaming theme foundation and configuration
  - Install required dependencies (framer-motion, fast-check for testing)
  - Create GamingThemeConfig type definitions in `types/theme.ts`
  - Create gaming theme configuration in `config/gaming-theme.ts` with dark mode colors, neon accents, gaming typography
  - Set up Tailwind CSS custom theme extending default config with gaming colors, fonts, shadows
  - Create GamingThemeProvider context component in `components/providers/gaming-theme-provider.tsx`
  - _Requirements: 3.2, 3.3, 3.6, 4.2_

- [ ]* 1.1 Write property test for theme color contrast
  - **Property 5: Text contrast meets WCAG AA**
  - **Validates: Requirements 4.4**
  - Use fast-check to generate text/background color pairs from theme
  - Calculate contrast ratios and verify WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)

- [ ] 2. Implement custom hooks for sidebar behavior
  - [ ] 2.1 Create useOutsideClick hook in `hooks/use-outside-click.ts`
    - Implement click detection outside ref element
    - Add mousedown and touchstart event listeners
    - Include enabled option for conditional activation
    - Clean up listeners on unmount
    - _Requirements: 2.1, 2.4_

  - [ ]* 2.2 Write property test for useOutsideClick
    - **Property 1: Outside click closes sidebar**
    - **Validates: Requirements 2.1**
    - Generate random click coordinates outside component bounds
    - Verify handler called for all outside clicks

  - [ ] 2.3 Create useNavigationListener hook in `hooks/use-navigation-listener.ts`
    - Use Next.js usePathname to detect route changes
    - Call callback on pathname change
    - Handle cleanup and prevent initial mount callback
    - _Requirements: 2.2_

  - [ ]* 2.4 Write property test for useNavigationListener
    - **Property 2: Navigation closes sidebar**
    - **Validates: Requirements 2.2**
    - Generate random navigation paths
    - Verify callback triggered on all route changes

  - [ ] 2.5 Write unit tests for custom hooks
    - Test useOutsideClick with inside/outside clicks
    - Test useNavigationListener with pathname changes
    - Test cleanup and edge cases

- [ ] 3. Implement shadcn sidebar with gaming theme
  - [ ] 3.1 Install and configure shadcn/ui sidebar component
    - Run `npx shadcn-ui@latest add sidebar`
    - Create GamingSidebar component in `components/navigation/gaming-sidebar.tsx`
    - Implement sidebar state management (open, collapsed, activeItem)
    - Apply gaming theme styling with Tailwind classes
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [ ] 3.2 Integrate auto-hide behavior
    - Use useOutsideClick hook to close sidebar on outside clicks
    - Use useNavigationListener hook to close sidebar on navigation
    - Implement conditional auto-hide (disabled when collapsed)
    - Add smooth closing animations with Framer Motion
    - _Requirements: 2.1, 2.2, 2.3, 2.5_

  - [ ] 3.3 Create navigation items with gaming theme
    - Define NavigationItem type in `types/navigation.ts`
    - Create navigation configuration in `config/navigation.ts`
    - Replace movie terminology: "Movies" → "Games", "TV Shows" → "Streams", "Watch" → "Play", "Continue Watching" → "Continue Playing"
    - Add gaming-themed icons (Gamepad, Trophy, Play, Search)
    - _Requirements: 3.4, 8.1, 8.2, 8.3, 8.4_

  - [ ]* 3.4 Write property test for sidebar state toggle
    - **Property 3: Sidebar state toggle**
    - **Validates: Requirements 1.4**
    - Generate random initial states
    - Verify toggle produces opposite state

  - [ ]* 3.5 Write unit tests for GamingSidebar
    - Test sidebar renders with gaming theme
    - Test open/close toggle functionality
    - Test navigation items display correctly
    - Test collapsed state prevents auto-hide (edge case)
    - Test mobile overlay behavior

- [ ] 4. Checkpoint - Verify sidebar functionality
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Implement terminology replacement across application
  - [ ] 5.1 Update page titles and headings
    - Replace "Movies" with "Games" in all page components
    - Replace "TV Shows" with "Gaming Series" or "Streams"
    - Update metadata and SEO titles
    - _Requirements: 8.1, 8.2_

  - [ ] 5.2 Update action buttons and CTAs
    - Replace "Watch" with "Play" in all button labels
    - Replace "Continue Watching" with "Continue Playing"
    - Update video player controls terminology
    - _Requirements: 8.3, 8.4_

  - [ ]* 5.3 Write property test for terminology replacement
    - **Property 4: Movie terminology replaced**
    - **Validates: Requirements 3.4, 8.1, 8.2, 8.3, 8.4**
    - Generate random page renders
    - Verify no movie-related terms in output

  - [ ]* 5.4 Write unit tests for terminology replacement
    - Test "Movies" → "Games" replacement
    - Test "TV Shows" → "Gaming Series" replacement
    - Test "Watch" → "Play" replacement
    - Test "Continue Watching" → "Continue Playing" replacement

- [ ] 6. Implement animation system
  - [ ] 6.1 Create PageTransitionWrapper component
    - Create component in `components/animations/page-transition-wrapper.tsx`
    - Implement entry/exit animations with Framer Motion
    - Add fade and slide transitions
    - Respect prefers-reduced-motion setting
    - _Requirements: 5.3, 7.1_

  - [ ] 6.2 Create AnimatedScrollContainer component
    - Create component in `components/animations/animated-scroll-container.tsx`
    - Use Framer Motion's useInView hook
    - Implement fade, slide, and scale animation variants
    - Add configurable threshold for trigger point
    - Respect prefers-reduced-motion setting
    - _Requirements: 5.1, 5.2_

  - [ ] 6.3 Create useReducedMotion hook
    - Create hook in `hooks/use-reduced-motion.ts`
    - Detect prefers-reduced-motion media query
    - Return boolean for conditional animation logic
    - _Requirements: 5.6, 10.6_

  - [ ]* 6.4 Write property test for scroll animations
    - **Property 6: Scroll animations trigger on viewport entry**
    - **Validates: Requirements 5.1, 5.2**
    - Generate random scroll positions
    - Verify animations trigger when elements enter viewport

  - [ ]* 6.5 Write property test for reduced motion
    - **Property 7: Reduced motion preference respected**
    - **Validates: Requirements 5.6, 10.6**
    - Generate random animated components
    - Set prefers-reduced-motion
    - Verify animations disabled or reduced

  - [ ]* 6.6 Write unit tests for animation components
    - Test PageTransitionWrapper entry/exit animations
    - Test AnimatedScrollContainer viewport detection
    - Test different animation variants
    - Test prefers-reduced-motion handling

- [ ] 7. Implement responsive design system
  - [ ] 7.1 Configure responsive breakpoints
    - Update Tailwind config with mobile (< 768px), tablet (768-1023px), desktop (1024px+)
    - Create responsive utility functions in `utils/responsive.ts`
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [ ] 7.2 Implement mobile-optimized sidebar
    - Add overlay behavior for mobile viewports
    - Ensure sidebar covers full height on mobile
    - Add backdrop with blur effect
    - _Requirements: 1.5_

  - [ ] 7.3 Implement responsive touch targets
    - Ensure all buttons/links are minimum 44x44px on mobile
    - Add appropriate padding to interactive elements
    - Test with mobile viewport
    - _Requirements: 6.5_

  - [ ] 7.4 Implement fluid typography
    - Add clamp() based font sizes in Tailwind config
    - Apply fluid typography to headings and body text
    - Ensure readability across all viewport sizes
    - _Requirements: 6.6_

  - [ ] 7.5 Implement responsive images
    - Add responsive image component in `components/ui/responsive-image.tsx`
    - Use Next.js Image component with proper sizing
    - Add srcset for different screen densities
    - Ensure images scale with containers
    - _Requirements: 6.7_

  - [ ]* 7.6 Write property test for touch target sizes
    - **Property 8: Touch targets meet minimum size on mobile**
    - **Validates: Requirements 6.5**
    - Generate random interactive elements
    - Set mobile viewport
    - Verify all touch targets ≥ 44x44px

  - [ ]* 7.7 Write property test for fluid typography
    - **Property 9: Fluid typography scales with viewport**
    - **Validates: Requirements 6.6**
    - Generate random viewport widths
    - Verify font sizes scale proportionally

  - [ ]* 7.8 Write property test for responsive images
    - **Property 10: Images are responsive**
    - **Validates: Requirements 6.7**
    - Generate random image elements
    - Verify responsive attributes present

  - [ ]* 7.9 Write unit tests for responsive behavior
    - Test mobile layout at 767px
    - Test tablet layout at 768-1023px
    - Test desktop layout at 1024px+
    - Test sidebar overlay on mobile

- [ ] 8. Checkpoint - Verify responsive design
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Implement page transitions and loading states
  - [ ] 9.1 Integrate PageTransitionWrapper with Next.js routing
    - Wrap page components with PageTransitionWrapper
    - Configure transition timing and easing
    - _Requirements: 7.1, 7.2_

  - [ ] 9.2 Create loading indicator component
    - Create LoadingIndicator in `components/ui/loading-indicator.tsx`
    - Add gaming-themed spinner with neon glow
    - Implement delay threshold (show after 200ms)
    - _Requirements: 7.4_

  - [ ] 9.3 Integrate loading states with navigation
    - Use Next.js useRouter to detect navigation start/complete
    - Show loading indicator for transitions > 200ms
    - Hide loading indicator on navigation complete
    - _Requirements: 7.4_

  - [ ]* 9.4 Write property test for page transitions
    - **Property 11: Page transitions apply on navigation**
    - **Validates: Requirements 7.1**
    - Generate random navigation events
    - Verify transition animations applied

  - [ ]* 9.5 Write property test for loading states
    - **Property 12: Loading states shown during transitions**
    - **Validates: Requirements 7.4**
    - Generate random navigation delays
    - Verify loading indicator appears for delays > 200ms

  - [ ]* 9.6 Write unit tests for transitions and loading
    - Test page transitions on route change
    - Test loading indicator appears after 200ms
    - Test loading indicator hides on complete

- [ ] 10. Implement performance optimizations
  - [ ] 10.1 Implement lazy loading for images
    - Configure Next.js Image component with lazy loading
    - Use loading="lazy" attribute for images
    - Implement intersection observer for custom components
    - _Requirements: 9.1_

  - [ ] 10.2 Implement scroll handler debouncing
    - Create useDebouncedScroll hook in `hooks/use-debounced-scroll.ts`
    - Debounce scroll handlers to 100ms intervals
    - Apply to all scroll-based animations
    - _Requirements: 9.3_

  - [ ]* 10.3 Write property test for lazy loading
    - **Property 13: Lazy loading for off-screen content**
    - **Validates: Requirements 9.1**
    - Generate random image positions
    - Verify off-screen images not loaded initially

  - [ ]* 10.4 Write property test for scroll debouncing
    - **Property 14: Scroll handlers are debounced**
    - **Validates: Requirements 9.3**
    - Generate rapid scroll events
    - Verify handler executes at most once per interval

  - [ ]* 10.5 Write unit tests for performance features
    - Test lazy loading triggers on scroll
    - Test debounced scroll handler timing
    - Test intersection observer cleanup

- [ ] 11. Implement accessibility features
  - [ ] 11.1 Implement keyboard navigation
    - Ensure all interactive elements are keyboard accessible
    - Add keyboard event handlers for sidebar (Escape to close)
    - Implement keyboard shortcuts (/ for search, Esc for close)
    - Ensure logical tab order throughout application
    - _Requirements: 10.1, 10.5, 10.7_

  - [ ] 11.2 Add ARIA labels and announcements
    - Add aria-label to all icon-only buttons
    - Add aria-labelledby to navigation items
    - Create announcement component for screen reader updates
    - Add aria-live region for sidebar state changes
    - _Requirements: 10.2, 10.3_

  - [ ] 11.3 Implement focus management
    - Trap focus in sidebar when open
    - Return focus to trigger button when sidebar closes
    - Manage focus on page transitions
    - Add visible focus indicators with gaming theme
    - _Requirements: 10.4_

  - [ ]* 11.4 Write property test for keyboard navigation
    - **Property 15: Keyboard navigation for all interactive elements**
    - **Validates: Requirements 10.1**
    - Generate random interactive elements
    - Verify all are keyboard accessible

  - [ ]* 11.5 Write property test for ARIA labels
    - **Property 16: Icon-only buttons have ARIA labels**
    - **Validates: Requirements 10.2**
    - Generate random icon-only buttons
    - Verify all have aria-label or aria-labelledby

  - [ ]* 11.6 Write property test for screen reader announcements
    - **Property 17: Sidebar state changes announced to screen readers**
    - **Validates: Requirements 10.3**
    - Generate random sidebar state changes
    - Verify announcements made via aria-live

  - [ ]* 11.7 Write property test for focus management
    - **Property 18: Focus management on sidebar state change**
    - **Validates: Requirements 10.4**
    - Generate random sidebar state changes
    - Verify focus moves appropriately

  - [ ]* 11.8 Write property test for keyboard shortcuts
    - **Property 19: Keyboard shortcuts work for common actions**
    - **Validates: Requirements 10.5**
    - Generate random keyboard events for shortcuts
    - Verify associated actions trigger

  - [ ]* 11.9 Write property test for tab order
    - **Property 20: Logical tab order maintained**
    - **Validates: Requirements 10.7**
    - Generate random page layouts
    - Verify tab order follows logical sequence

  - [ ]* 11.10 Write unit tests for accessibility features
    - Test keyboard navigation (Tab, Enter, Escape)
    - Test ARIA labels present on icon buttons
    - Test screen reader announcements
    - Test focus trap in sidebar
    - Test focus return on sidebar close

- [ ] 12. Apply gaming theme to existing pages
  - [ ] 12.1 Update dashboard/home page
    - Apply gaming color scheme and typography
    - Replace movie-themed hero section with gaming hero
    - Add scroll animations to content sections
    - Wrap page in PageTransitionWrapper
    - _Requirements: 3.1, 3.2, 3.3, 5.1_

  - [ ] 12.2 Update content listing pages
    - Apply gaming theme to game/stream cards
    - Add hover animations with neon glow effects
    - Implement scroll animations for card grids
    - Update card terminology (Watch → Play)
    - _Requirements: 3.1, 4.6, 5.1_

  - [ ] 12.3 Update video player page
    - Apply gaming theme to player controls
    - Update player terminology to gaming equivalents
    - Add smooth transitions for control visibility
    - _Requirements: 3.1, 8.5_

  - [ ] 12.4 Update search page
    - Apply gaming theme to search interface
    - Add animated search results
    - Implement smooth filtering transitions
    - _Requirements: 3.1, 5.1_

- [ ] 13. Final integration and polish
  - [ ] 13.1 Integrate all components in root layout
    - Wrap app with GamingThemeProvider
    - Add GamingSidebar to root layout
    - Ensure all pages use PageTransitionWrapper
    - Test navigation flow across all pages
    - _Requirements: 1.1, 7.1_

  - [ ] 13.2 Add micro-interactions and polish
    - Add button click animations (scale, ripple)
    - Add input focus animations
    - Add card hover effects with lift and glow
    - Implement parallax effects on hero sections
    - _Requirements: 4.6, 5.4, 5.7_

  - [ ] 13.3 Optimize and test performance
    - Run Lighthouse audit
    - Verify animations maintain 60fps
    - Check bundle size and optimize imports
    - Test lazy loading effectiveness
    - _Requirements: 9.1, 9.2, 9.5_

  - [ ]* 13.4 Run full accessibility audit
    - Run axe-core automated tests
    - Manual keyboard navigation testing
    - Manual screen reader testing
    - Verify all property tests pass
    - _Requirements: 10.1-10.7_

- [ ] 14. Final checkpoint - Complete testing and validation
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties with 100+ iterations
- Unit tests validate specific examples and edge cases
- All animation implementations must respect prefers-reduced-motion
- Gaming theme uses dark mode with neon accents (purple, blue, green)
- Sidebar auto-hide is disabled when in collapsed state
- All interactive elements must meet WCAG AA accessibility standards
