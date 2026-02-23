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
  ChevronLeft,
  Clapperboard,
  Menu,
} from "lucide-react";
import { useClerk } from "@clerk/nextjs";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_COLLAPSED = "5rem";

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

export function Sidebar() {
  const pathname = usePathname();
  const { signOut } = useClerk();

  // Persist collapse state
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  // Toggle function
  const toggleSidebar = () => setIsCollapsed((prev) => !prev);

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "hidden md:flex flex-col h-screen fixed left-0 top-0 z-40 border-r border-white/5 bg-[#0f0c1b]/95 backdrop-blur-xl transition-all duration-300 ease-in-out",
          isCollapsed ? "items-center" : "items-start"
        )}
        style={{ width: isCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH }}
      >
        {/* Header / Logo */}
        <div
          className={cn(
            "flex h-20 items-center w-full px-4",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-800 shadow-lg shadow-primary/20">
              <Clapperboard className="h-5 w-5 text-white" />
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold tracking-wide text-white whitespace-nowrap animate-in fade-in duration-300">
                Strimio
              </span>
            )}
          </div>

          {/* Collapse Trigger (Only visible when expanded) */}
          {!isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="h-8 w-8 text-muted-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
        </div>

        <Separator className="bg-white/5" />

        {/* Navigation Links */}
        <div className="flex-1 w-full py-6 space-y-6 px-3 overflow-y-auto scrollbar-hide">
          {/* Main Menu */}
          <NavGroup
            title="Menu"
            items={navItems}
            isCollapsed={isCollapsed}
            pathname={pathname}
          />

          {/* Library */}
          <NavGroup
            title="Library"
            items={libraryItems}
            isCollapsed={isCollapsed}
            pathname={pathname}
          />
        </div>

        {/* Footer Actions */}
        <div className="w-full p-3 border-t border-white/5">
          {isCollapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleSidebar}
                  className="w-full h-11 justify-center rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">Expand Sidebar</TooltipContent>
            </Tooltip>
          ) : (
            <Button
              onClick={() => signOut()}
              variant="ghost"
              className="w-full justify-start h-11 rounded-xl px-4 text-muted-foreground hover:bg-red-500/10 hover:text-red-500"
            >
              <LogOut className="h-5 w-5 mr-3" />
              <span>Log Out</span>
            </Button>
          )}
        </div>
      </aside>
    </TooltipProvider>
  );
}

// --- Helper Component for Nav Items ---
interface NavGroupProps {
  title: string;
  items: NavItem[];
  isCollapsed: boolean;
  pathname: string;
}

function NavGroup({ title, items, isCollapsed, pathname }: NavGroupProps) {
  return (
    <div className="space-y-2">
      {!isCollapsed && (
        <h4 className="px-4 text-xs font-semibold uppercase text-muted-foreground/50 tracking-wider">
          {title}
        </h4>
      )}
      <nav className="space-y-1">
        {items.map((item) => {
          const isActive = pathname === item.href;

          if (isCollapsed) {
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl mx-auto transition-all",
                      isActive
                        ? "bg-primary text-white shadow-lg shadow-primary/25"
                        : "text-muted-foreground hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="bg-[#1a1625] border-white/10 text-white"
                >
                  {item.label}
                </TooltipContent>
              </Tooltip>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-11 w-full items-center rounded-xl px-4 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 mr-3",
                  isActive ? "text-white" : "text-muted-foreground"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
