"use client";

import { MobileNav } from "@/components/layout/mobile-nav";
import { UserDropdown } from "@/components/layout/user-dropdown";

export function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#0a0414]/80 border-b border-purple-500/10">
      <div className="flex h-20 items-center justify-between px-4 md:px-8 lg:px-12 max-w-[1920px] mx-auto">
        {/* Mobile Menu - Only visible on mobile */}
        <div className="md:hidden">
          <MobileNav />
        </div>
        
        {/* Spacer for desktop to push user dropdown to the right */}
        <div className="hidden md:block flex-1" />
        
        {/* User Dropdown - Always on the right */}
        <div className="ml-auto">
          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
