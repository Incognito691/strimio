"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Film, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Static positions for background elements to avoid hydration mismatch
const backgroundBlobs = [
  { width: 200, height: 200, left: 10, top: 20 },
  { width: 150, height: 150, left: 80, top: 60 },
  { width: 180, height: 180, left: 60, top: 10 },
  { width: 220, height: 220, left: 30, top: 70 },
  { width: 160, height: 160, left: 90, top: 30 },
  { width: 190, height: 190, left: 20, top: 50 },
  { width: 170, height: 170, left: 70, top: 80 },
  { width: 210, height: 210, left: 40, top: 15 },
  { width: 140, height: 140, left: 85, top: 45 },
  { width: 230, height: 230, left: 15, top: 65 },
];

const particles = [
  { left: 15, top: 25 },
  { left: 85, top: 70 },
  { left: 45, top: 15 },
  { left: 75, top: 55 },
  { left: 25, top: 80 },
  { left: 65, top: 35 },
  { left: 35, top: 60 },
  { left: 90, top: 20 },
  { left: 55, top: 75 },
  { left: 10, top: 45 },
];

export default function NotFound() {
  return (
    <div className="not-found-page min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0414] via-[#1a0e2e] to-[#0a0414]">
        <div className="absolute inset-0 opacity-20">
          {backgroundBlobs.map((blob, i) => (
            <motion.div
              key={i}
              className="absolute bg-purple-500/10 rounded-full blur-2xl"
              style={{
                width: blob.width,
                height: blob.height,
                left: `${blob.left}%`,
                top: `${blob.top}%`,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 5 + (i % 3),
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* 404 Number */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8"
        >
          <div className="text-[180px] md:text-[240px] font-outfit font-bold leading-none">
            <span className="bg-gradient-to-br from-purple-400 via-fuchsia-400 to-purple-600 bg-clip-text text-transparent">
              404
            </span>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-fuchsia-600 opacity-20 blur-3xl" />
        </motion.div>

        {/* Film reel icon */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/20 to-fuchsia-600/20 border border-purple-500/30">
            <Film className="h-10 w-10 text-purple-400" />
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-4 mb-8"
        >
          <h1 className="font-outfit text-3xl md:text-4xl font-bold text-white">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-400 max-w-md mx-auto">
            Looks like this page took an unexpected plot twist. The content you're looking for doesn't exist or has been moved.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/">
            <Button
              size="lg"
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all group"
            >
              <Home className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
              Back to Home
            </Button>
          </Link>

          <Link href="/movies">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 rounded-xl border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-white font-medium transition-all group"
            >
              <Film className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
              Browse Movies
            </Button>
          </Link>
        </motion.div>

        {/* Decorative elements
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-16 flex items-center justify-center gap-2 text-sm text-gray-500"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Use the navigation above to find what you're looking for</span>
        </motion.div> */}
      </div>

      {/* Floating particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + (i % 2),
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
