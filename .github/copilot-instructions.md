# Strimio AI Guide

## Architecture & Data Flow

- Next.js 14 App Router project; the root shell in [app/layout.tsx](app/layout.tsx) wraps all pages with `ClerkProvider`, global nav/footer, and should remain server-rendered for metadata + SEO.
- Screen-level routes under [app](app) follow a "data-fetch server component → animated client UI" split; mimic [app/page.tsx](app/page.tsx) by fetching TMDB data via `Promise.all` and passing plain JSON into client rows.
- If adding new pages, set `export const revalidate` when data can be cached (home uses 3600 seconds) to stay consistent with ISR expectations.
- TMDB access is centralized in [lib/tmdb.ts](lib/tmdb.ts); extend these helpers instead of sprinkling raw `fetch` calls so API keys, base URLs, and query params stay normalized.
- Shared typing lives in [types/tmdb.ts](types/tmdb.ts); import these interfaces when shaping responses or Zustand state to avoid `any` creep.

## Styling & UI Composition

- Tailwind + shadcn/ui components provide the "glassy purple" look; reuse utility classes (`glass-effect`, `glow-purple`) already defined in [app/globals.css](app/globals.css) to stay on-brand.
- Build hero/section content with the existing primitives: `HeroBanner`, `CarouselRow`, `MediaCard`, and `ContinueWatchingRow` in [components](components) already handle responsive layout, Framer Motion entry, and adult-content badges.
- When creating new grid or list UIs, prefer `MediaCard` (see [components/media-card.tsx](components/media-card.tsx)) so hover overlays, ratings, and 18+ handling stay consistent.
- Use the `cn` helper from [lib/utils.ts](lib/utils.ts) whenever class logic becomes non-trivial.

## Search, Discovery & State

- Discovery pages ([app/movies/page.tsx](app/movies/page.tsx), [app/tv/page.tsx](app/tv/page.tsx)) are client components that drive filters/pagination via `discoverMovies`/`discoverTVShows`; maintain the `hasMore` + `page < 500` guard when adding new filters because TMDB caps pagination at 500.
- The global Zustand store in [lib/store.ts](lib/store.ts) persists `watchProgress` and `myList` in localStorage under `strimio-storage`; call `addToWatchProgress`, `updateWatchProgress`, etc., from any player-related feature so Continue Watching stays accurate.
- `ContinueWatchingRow` in [components/continue-watching-row.tsx](components/continue-watching-row.tsx) expects backdrop paths and optional TV metadata; when extending progress tracking, keep IDs in the `type-tmdbId-season-episode` format used there.
- Search UX in [app/search/page.tsx](app/search/page.tsx) relies on the `debounce` helper from [lib/utils.ts](lib/utils.ts) and mirrors query state to the URL via `router.push`; follow that pattern for any new live-search experiences.

## Player & External Integrations

- Streaming uses SuperEmbed embeds via `PlayerEmbed` ([components/player-embed.tsx](components/player-embed.tsx)), which constructs `https://multiembed.mov/?video_id=...` URLs; always pass TMDB IDs and optional `s`/`e` params rather than raw file links.
- Movie playback toggles are encapsulated in [components/movie-player-section.tsx](components/movie-player-section.tsx); reuse its URL and fullscreen handling instead of duplicating queryparam syncing logic.
- TV playback with season/episode context lives in [components/tv-player-section.tsx](components/tv-player-section.tsx) and is triggered from the tabs rendered in [app/tv/[id]/page.tsx](app/tv/%5Bid%5D/page.tsx); feed it exact `season`/`episode` numbers when building deep links.
- The legacy PHP fallback `public/se_player.php` must stay routable (see `isPublicRoute` in [middleware.ts](middleware.ts)) for SuperEmbed compatibility; dont block it behind auth.

## Auth & Routing

- Clerk protects all non-public routes through [middleware.ts](middleware.ts); if you add a new public marketing page, append its glob to `isPublicRoute`, otherwise expect `auth().protect()` to enforce login.
- Sign-in/up catch-all routes already exist under [app/sign-in](app/sign-in/%5B%5B...sign-in%5D%5D) and [app/sign-up](app/sign-up/%5B%5B...sign-up%5D%5D); reuse these for auth flows rather than creating duplicates.

## Developer Workflow

- Run `npm run dev`, `npm run build`, `npm run start`, and `npm run lint` from [package.json](package.json); no custom scripts exist.
- Required env vars (see README) include `NEXT_PUBLIC_TMDB_API_KEY`, `NEXT_PUBLIC_TMDB_BASE_URL`, `NEXT_PUBLIC_TMDB_W500_IMAGE_URL`, `NEXT_PUBLIC_TMDB_ORIGINAL_IMAGE_URL`, and Clerk keys; missing any will throw at module import because [lib/tmdb.ts](lib/tmdb.ts) fails fast.
- When testing TMDB helpers locally, remember they set `next: { revalidate: 3600 }`; use `npm run dev` rather than hitting the API via node scripts so Next9s cache layer is respected.
- Deployments expect Node 18+ (per README) and Vercel-style env injection; update `.env.local` and Vercel dashboard simultaneously to avoid runtime 500s.
