import type { Metadata } from "next";
import { ReactNode } from "react";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppClerkProvider } from "@/components/providers/clerk-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { MainLayout } from "@/components/layout/main-layout";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Strimio - Stream Movies & TV Shows",
    template: "%s | Strimio",
  },
  description:
    "Your ultimate destination for streaming movies and TV shows online. Watch the latest releases and classic favorites.",
  keywords: ["movies", "tv shows", "streaming", "watch online", "cinema"],
  authors: [{ name: "Strimio" }],
  creator: "Strimio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://strimio.com",
    title: "Strimio - Stream Movies & TV Shows",
    description:
      "Your ultimate destination for streaming movies and TV shows online.",
    siteName: "Strimio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strimio - Stream Movies & TV Shows",
    description:
      "Your ultimate destination for streaming movies and TV shows online.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${outfit.variable}`}>
      <body className={`${inter.className} bg-background text-foreground antialiased overflow-x-hidden`}>
        <AppClerkProvider>
          <QueryProvider>
            <MainLayout>{children}</MainLayout>
          </QueryProvider>
        </AppClerkProvider>
      </body>
    </html>
  );
}
