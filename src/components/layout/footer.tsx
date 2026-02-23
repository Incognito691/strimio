import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto px-4 py-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 backdrop-blur-md">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/30 to-transparent blur-3xl" />
          <div className="relative grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-10">
            <div className="space-y-4 md:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-primary/60 to-primary/30">
                  <Film className="h-6 w-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold tracking-wide">
                    Strimio
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Stream smarter. Watch better.
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Discover, track, and stream your favorite movies and TV shows
                with a clean, fast, and modern experience.
              </p>
            </div>

            <div className="md:col-span-5">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                Browse
              </h3>
              <nav className="flex flex-wrap gap-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/movies", label: "Movies" },
                  { href: "/tv", label: "TV Shows" },
                  { href: "/search", label: "Search" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-white/20 hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                Legal
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="#"
                    className="transition-colors hover:text-foreground"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="transition-colors hover:text-foreground"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li className="pt-2 text-xs text-muted-foreground/80">
                  This product uses the TMDB API but is not endorsed or
                  certified by TMDB.
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 p-4 text-center text-xs text-muted-foreground md:text-sm">
            <p>
              © {currentYear} Strimio — Powered by{" "}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                TMDB
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
