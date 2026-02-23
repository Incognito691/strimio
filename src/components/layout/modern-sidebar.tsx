"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Film,
  Tv,
  Search,
  Clock,
  Heart,
  Clapperboard,
  ChevronRight,
  X,
} from "lucide-react";
import { useClerk } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useNavigationListener } from "@/hooks/use-navigation-listener";
import { Button } from "../ui/button";

type NavItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Movies", icon: Film, href: "/movies" },
  { label: "TV Shows", icon: Tv, href: "/tv" },
  { label: "Search", icon: Search, href: "/search" },
];

const libraryItems: NavItem[] = [
  { label: "History", icon: Clock, href: "/history" },
  { label: "Favorites", icon: Heart, href: "/favorites" },
];

export function ModernSidebar() {
  const pathname = usePathname();
  const sidebarRef = React.useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = React.useState(false);

  // Auto-hide on outside click
  useOutsideClick(
    sidebarRef,
    () => {
      if (isOpen) {
        setIsOpen(false);
      }
    },
    { enabled: isOpen }
  );

  // Auto-hide on navigation
  useNavigationListener(() => {
    if (isOpen) {
      setIsOpen(false);
    }
  });

  return (
    <>
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.aside
            ref={sidebarRef}
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="hidden md:flex flex-col h-screen w-[280px] fixed left-0 top-0 z-50 bg-[#0a0414] border-r border-purple-500/10"
          >
            {/* Neon glow effect on border */}
            <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-purple-500/50 to-transparent pointer-events-none" />
            
            {/* Header */}
            <div className="flex items-center justify-between h-20 px-6 border-b border-purple-500/10">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600">
                    <Clapperboard className="h-6 w-6 text-white" />
                  </div>
                </div>
                <span className="font-outfit text-2xl font-bold tracking-tight text-white">
                  Strimio
                </span>
              </Link>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-9 w-9 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
              {/* Main Menu */}
              <div className="space-y-1">
                <h3 className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Menu
                </h3>
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "relative flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-[15px] transition-all group",
                          isActive
                            ? "text-white"
                            : "text-gray-400 hover:text-white"
                        )}
                      >
                        {/* Active indicator */}
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-fuchsia-600/20 rounded-xl border border-purple-500/30"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        
                        {/* Hover effect */}
                        {!isActive && (
                          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-xl transition-colors" />
                        )}

                        {/* Icon with neon glow on active */}
                        <div className="relative z-10">
                          {isActive && (
                            <div className="absolute inset-0 bg-purple-500 rounded-lg blur-md opacity-40" />
                          )}
                          <Icon
                            className={cn(
                              "h-5 w-5 relative transition-transform group-hover:scale-110",
                              isActive ? "text-purple-400" : "text-gray-400 group-hover:text-gray-300"
                            )}
                          />
                        </div>

                        <span className="relative z-10">{item.label}</span>

                        {/* Neon accent line on active */}
                        {isActive && (
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-500 to-fuchsia-500 rounded-l-full"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Library */}
              <div className="space-y-1">
                <h3 className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Library
                </h3>
                {libraryItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (navItems.length + index) * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "relative flex items-center gap-3 px-3 py-3 rounded-xl font-medium text-[15px] transition-all group",
                          isActive
                            ? "text-white"
                            : "text-gray-400 hover:text-white"
                        )}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-fuchsia-600/20 rounded-xl border border-purple-500/30"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        
                        {!isActive && (
                          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-xl transition-colors" />
                        )}

                        <div className="relative z-10">
                          {isActive && (
                            <div className="absolute inset-0 bg-purple-500 rounded-lg blur-md opacity-40" />
                          )}
                          <Icon
                            className={cn(
                              "h-5 w-5 relative transition-transform group-hover:scale-110",
                              isActive ? "text-purple-400" : "text-gray-400 group-hover:text-gray-300"
                            )}
                          />
                        </div>

                        <span className="relative z-10">{item.label}</span>

                        {isActive && (
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-500 to-fuchsia-500 rounded-l-full"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Toggle button when sidebar is hidden */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            whileHover={{ x: 4 }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
            onClick={() => setIsOpen(true)}
            className="hidden md:flex fixed left-0 top-6 z-50 h-10 w-10 items-center justify-center rounded-r-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow group"
          >
            <ChevronRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
