import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatYear(dateString?: string | null): string {
  if (!dateString) return "N/A";
  return new Date(dateString).getFullYear().toString();
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getImageUrl(
  path: string | null,
  size: "original" | "w500" = "w500"
): string {
  if (!path) return "/placeholder.png";
  const baseUrl =
    size === "original"
      ? process.env.NEXT_PUBLIC_TMDB_ORIGINAL_IMAGE_URL
      : process.env.NEXT_PUBLIC_TMDB_W500_IMAGE_URL;

  return `${baseUrl}${path}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  wait: number
) {
  let timeout: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
}
