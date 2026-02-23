"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, ArrowUpDown, Star, Calendar, TrendingUp } from "lucide-react";

interface SortFilterProps {
  selectedSort: string;
  onSortChange: (sort: string) => void;
}

const sortOptions = [
  { value: "popularity.desc", label: "Most Popular", icon: TrendingUp },
  { value: "vote_average.desc", label: "Highest Rated", icon: Star },
  { value: "primary_release_date.desc", label: "Newest First", icon: Calendar },
  { value: "primary_release_date.asc", label: "Oldest First", icon: Calendar },
];

export function SortFilter({ selectedSort, onSortChange }: SortFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const selectedOption = sortOptions.find(opt => opt.value === selectedSort) || sortOptions[0];
  const SelectedIcon = selectedOption.icon;

  return (
    <div ref={containerRef} className="relative">
      {/* Sort Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <ArrowUpDown className="h-4 w-4 text-purple-400" />
        <span className="text-sm font-semibold text-white">
          Sort: {selectedOption.label}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 right-0 w-56 bg-[#1a0e2e] border border-white/10 rounded-xl shadow-2xl shadow-purple-500/20 overflow-hidden z-50"
          >
            {sortOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedSort === option.value;

              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${
                    isSelected
                      ? "bg-linear-to-r from-purple-600/30 to-fuchsia-600/30 text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isSelected ? "text-purple-400" : "text-gray-500"}`} />
                  <span className="text-sm font-medium">{option.label}</span>
                  {isSelected && (
                    <motion.div
                      layoutId="selectedSort"
                      className="ml-auto w-2 h-2 rounded-full bg-purple-500"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
