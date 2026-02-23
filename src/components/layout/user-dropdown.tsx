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
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";
import { useClerk, useUser } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

type NavItem = {
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
  protected?: boolean;
};

const navItems: NavItem[] = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Movies", icon: Film, href: "/movies" },
  { label: "TV Shows", icon: Tv, href: "/tv" },
  { label: "Search", icon: Search, href: "/search" },
];

const libraryItems: NavItem[] = [
  { label: "History", icon: Clock, href: "/history", protected: true },
  { label: "Favorites", icon: Heart, href: "/favorites", protected: true },
];

export function UserDropdown() {
  const { signOut } = useClerk();
  const { user } = useUser();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut();
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* User Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 h-12 px-4 rounded-2xl border border-purple-500/20 bg-[#0a0414]/60 hover:bg-[#0a0414] hover:border-purple-500/40 transition-all group relative overflow-hidden"
      >
        {/* Animated gradient on hover */}
        <div className="absolute inset-0 bg-linear-to-r from-purple-600/0 via-purple-600/10 to-fuchsia-600/0 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Avatar */}
        <div className="relative h-8 w-8 rounded-full overflow-hidden ring-2 ring-purple-500/20 group-hover:ring-purple-400/40 transition-all">
          {user?.imageUrl ? (
            <Image
              src={user.imageUrl}
              alt={user.firstName || "User"}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          )}
        </div>

        {/* User Name - Hidden on mobile */}
        <span className="hidden sm:block text-sm font-medium text-white relative z-10">
          {user?.firstName || "User"}
        </span>

        {/* Chevron */}
        <ChevronDown
          className={cn(
            "h-4 w-4 text-gray-400 group-hover:text-purple-400 transition-all duration-200 relative z-10",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-72 bg-linear-to-br from-[#0f0c1b]/98 via-[#1a0e2e]/98 to-[#0f0c1b]/98 backdrop-blur-2xl border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-900/40 overflow-hidden z-50"
          >
            {/* Animated gradient border effect */}
            <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 via-fuchsia-500/20 to-purple-500/20 opacity-50 blur-xl" />
            
            <div className="relative z-10">
              {/* User Info */}
              <div className="p-4 border-b border-purple-500/20 bg-linear-to-r from-purple-500/5 to-fuchsia-500/5">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden ring-2 ring-purple-500/40 shadow-lg shadow-purple-500/20">
                    {user?.imageUrl ? (
                      <Image
                        src={user.imageUrl}
                        alt={user.firstName || "User"}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center">
                        <User className="h-7 w-7 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white truncate text-lg">
                      {user?.firstName || "User"}
                    </div>
                    <div className="text-sm text-gray-400 truncate">
                      {user?.primaryEmailAddress?.emailAddress}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <div className="p-2">
                {/* Main Menu */}
                <div className="mb-2">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Menu
                  </div>
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative group overflow-hidden",
                          isActive
                            ? "bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 text-white border border-purple-500/30"
                            : "text-gray-400 hover:text-white hover:bg-purple-500/10"
                        )}
                      >
                        {isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-fuchsia-600/10" />
                        )}
                        <Icon className={cn("h-4 w-4 relative z-10", isActive && "text-purple-400")} />
                        <span className="relative z-10">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>

                {/* Library */}
                <div className="mb-2">
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Library
                  </div>
                  {libraryItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative group overflow-hidden",
                          isActive
                            ? "bg-gradient-to-r from-purple-500/20 to-fuchsia-500/20 text-white border border-purple-500/30"
                            : "text-gray-400 hover:text-white hover:bg-purple-500/10"
                        )}
                      >
                        {isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-fuchsia-600/10" />
                        )}
                        <Icon className={cn("h-4 w-4 relative z-10", isActive && "text-purple-400")} />
                        <span className="relative z-10">{item.label}</span>
                        {item.protected && (
                          <span className="ml-auto text-xs px-2 py-0.5 rounded-md bg-gradient-to-r from-purple-500/30 to-fuchsia-500/30 text-purple-300 font-semibold border border-purple-500/30 relative z-10">
                            Pro
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Logout */}
              <div className="p-2 border-t border-purple-500/20 bg-gradient-to-r from-purple-500/5 to-fuchsia-500/5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all group relative overflow-hidden border border-transparent hover:border-red-500/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/5 to-red-600/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <LogOut className="h-4 w-4 group-hover:scale-110 transition-transform relative z-10" />
                  <span className="relative z-10">Log Out</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
