"use client";

import { motion } from "framer-motion";
import { Film } from "lucide-react";

export function MoviesLoader() {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      {/* Animated Film Icon */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <div className="h-20 w-20 rounded-2xl bg-linear-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
          <Film className="h-10 w-10 text-white" />
        </div>
      </motion.div>

      {/* Loading Text */}
      <div className="flex flex-col items-center gap-2">
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white font-semibold text-lg"
        >
          Loading Movies
        </motion.p>

        {/* Animated Dots */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: index * 0.2,
              }}
              className="h-2 w-2 rounded-full bg-purple-500"
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-1/3 bg-linear-to-r from-purple-600 to-fuchsia-600 rounded-full"
        />
      </div>
    </div>
  );
}
