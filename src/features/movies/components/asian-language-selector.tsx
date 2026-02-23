"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Globe } from "lucide-react";

interface AsianLanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChangeAction: (lang: string) => void;
  isActive: boolean;
}

const asianLanguages = [
  { code: "ko", label: "Korean", flag: "🇰🇷" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "zh", label: "Chinese", flag: "🇨🇳" },
];

export function AsianLanguageSelector({ selectedLanguage, onLanguageChangeAction, isActive }: AsianLanguageSelectorProps) {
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

  const selectedLang = asianLanguages.find(lang => lang.code === selectedLanguage) || asianLanguages[0];

  return (
    <div ref={containerRef} className="relative">
      {/* Dropdown Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-3 px-5 py-2.5 rounded-xl transition-all ${
          isActive
            ? "bg-linear-to-br from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/30"
            : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Globe className="h-4 w-4" />
        <span className="text-sm font-semibold">
          {selectedLang.flag} {selectedLang.label}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-4 w-4" />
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
            className="absolute top-full mt-2 right-0 w-48 bg-[#1a0e2e] border border-white/10 rounded-xl shadow-2xl shadow-green-500/20 overflow-hidden z-50"
          >
            {asianLanguages.map((lang) => {
              const isSelected = selectedLanguage === lang.code;

              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLanguageChangeAction(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${
                    isSelected
                      ? "bg-linear-to-r from-green-600/30 to-emerald-600/30 text-white"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className="text-sm font-medium">{lang.label}</span>
                  {isSelected && (
                    <motion.div
                      layoutId="selectedAsianLang"
                      className="ml-auto w-2 h-2 rounded-full bg-green-500"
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
