import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MediaType } from "@/features/movies/types";

export interface WatchProgress {
  id: string;
  type: MediaType;
  tmdbId: number;
  title: string;
  poster: string | null;
  backdrop: string | null;
  progress: number;
  runtime?: number;
  season?: number;
  episode?: number;
  episodeTitle?: string;
  timestamp: number;
}

interface WatchListItem {
  id: number;
  type: MediaType;
  title: string;
  poster: string | null;
  backdrop: string | null;
}

interface WatchStore {
  watchProgress: WatchProgress[];
  addToWatchProgress: (
    item: Omit<WatchProgress, "id" | "timestamp"> & { id?: string }
  ) => void;
  updateWatchProgress: (id: string, progress: number) => void;
  removeFromWatchProgress: (id: string) => void;
  clearWatchProgress: () => void;
  myList: WatchListItem[];
  addToMyList: (item: WatchListItem) => void;
  removeFromMyList: (id: number, type: MediaType) => void;
  isInMyList: (id: number, type: MediaType) => boolean;
}

const WATCH_PROGRESS_LIMIT = 20;

export const useWatchStore = create<WatchStore>()(
  persist(
    (set, get) => ({
      watchProgress: [],
      addToWatchProgress: (item) => {
        const suffix =
          item.season !== undefined && item.episode !== undefined
            ? `-${item.season}-${item.episode}`
            : "";
        const id = item.id ?? `${item.type}-${item.tmdbId}${suffix}`;
        const entry: WatchProgress = {
          ...item,
          id,
          timestamp: Date.now(),
        };

        set((state) => {
          const filtered = state.watchProgress.filter((p) => p.id !== id);
          return {
            watchProgress: [entry, ...filtered].slice(0, WATCH_PROGRESS_LIMIT),
          };
        });
      },
      updateWatchProgress: (id, progress) => {
        set((state) => ({
          watchProgress: state.watchProgress.map((entry) =>
            entry.id === id
              ? { ...entry, progress, timestamp: Date.now() }
              : entry
          ),
        }));
      },
      removeFromWatchProgress: (id) => {
        set((state) => ({
          watchProgress: state.watchProgress.filter((entry) => entry.id !== id),
        }));
      },
      clearWatchProgress: () => set({ watchProgress: [] }),
      myList: [],
      addToMyList: (item) => {
        set((state) => {
          const exists = state.myList.some(
            (entry) => entry.id === item.id && entry.type === item.type
          );
          if (exists) {
            return state;
          }
          return { myList: [item, ...state.myList] };
        });
      },
      removeFromMyList: (id, type) => {
        set((state) => ({
          myList: state.myList.filter(
            (entry) => !(entry.id === id && entry.type === type)
          ),
        }));
      },
      isInMyList: (id, type) =>
        get().myList.some((entry) => entry.id === id && entry.type === type),
    }),
    {
      name: "strimio-watch-store",
      version: 1,
    }
  )
);

interface WatchHistoryStore {
  history: Record<string, WatchProgress>;
  updateProgress: (item: WatchProgress) => void;
  removeFromHistory: (id: string) => void;
  getHistoryList: () => WatchProgress[];
}

export const useWatchHistory = create<WatchHistoryStore>()(
  persist(
    (set, get) => ({
      history: {},
      updateProgress: (item) =>
        set((state) => ({
          history: {
            ...state.history,
            [item.id]: { ...item, timestamp: Date.now() },
          },
        })),
      removeFromHistory: (id) =>
        set((state) => {
          const next = { ...state.history };
          delete next[id];
          return { history: next };
        }),
      getHistoryList: () =>
        Object.values(get().history).sort((a, b) => b.timestamp - a.timestamp),
    }),
    { name: "strimio-watch-history" }
  )
);
