// src/features/movies/types.ts

// --- 1. Basic Enums & Helpers ---
export type MediaType = "movie" | "tv";

export interface Genre {
  id: number;
  name: string;
}

// --- 2. Shared/Common UI Types (The Missing Part) ---
// This is the clean "ViewModel" we use for MovieCard to handle both Movies and TV Shows uniformly
export interface MovieSummary {
  id: number;
  title: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate?: string;
  voteAverage: number;
  voteCount?: number;
  popularity?: number;
  genreIds?: number[];
  isAdult?: boolean;
  runtime?: number;
  mediaType?: MediaType;
}

// --- 3. Raw API Responses (TMDB) ---

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  genre_ids: number[];
  genres?: Genre[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  video: boolean;
  original_language: string;
  runtime?: number;
  tagline?: string;
  status?: string;
  budget?: number;
  revenue?: number;
}

export interface TVShow {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  genres?: Genre[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  origin_country: string[];
  original_language: string;
  number_of_seasons?: number;
  number_of_episodes?: number;
  episode_run_time?: number[];
  seasons?: Season[];
  status?: string;
  type?: string;
  tagline?: string;
}

export interface Season {
  id: number;
  season_number: number;
  name: string;
  overview: string;
  poster_path: string | null;
  air_date: string;
  episode_count: number;
  episodes?: Episode[];
}

export interface Episode {
  id: number;
  episode_number: number;
  season_number: number;
  name: string;
  overview: string;
  still_path: string | null;
  air_date: string;
  vote_average: number;
  runtime: number;
  crew?: Crew[];
  guest_stars?: Cast[];
}

export interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface Crew {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

// --- 4. Detailed Composite Types ---

export interface MovieDetails extends Movie {
  credits?: {
    cast: Cast[];
    crew: Crew[];
  };
  videos?: {
    results: Video[];
  };
  similar?: TMDBResponse<Movie>;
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
}

export interface TVShowDetails extends TVShow {
  credits?: {
    cast: Cast[];
    crew: Crew[];
  };
  videos?: {
    results: Video[];
  };
  similar?: TMDBResponse<TVShow>;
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

export interface SearchResult {
  id: number;
  media_type: MediaType;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  overview: string;
}

// Add this to the bottom of src/features/movies/types.ts

export interface WatchProgress {
  id: string; // usually `${type}-${tmdbId}`
  tmdbId: number;
  type: MediaType;
  title: string;
  poster: string | null;
  backdrop: string | null;
  progress: number; // percentage (0-100) or seconds played
  timestamp: number; // Date.now() for sorting
  season?: number;
  episode?: number;
  episodeTitle?: string;
  totalDuration?: number;
}
