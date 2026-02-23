"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Clapperboard, Home, Film, Tv, Search } from "lucide-react";
import { useClerk } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const routes = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Movies", icon: Film, href: "/movies" },
  { label: "TV Shows", icon: Tv, href: "/tv" },
  { label: "Search", icon: Search, href: "/search" },
];

export function MobileNav() {
  const pathname = usePathname();
  const { signOut } = useClerk();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-white">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 bg-[#0f0c1b] border-r-white/10 p-0 text-white">
        <SheetHeader className="h-20 flex items-center justify-start px-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-800">
              <Clapperboard className="h-5 w-5 text-white" />
            </div>
            <SheetTitle className="text-xl font-bold text-white">Strimio</SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex flex-col gap-6 p-6">
          <nav className="flex flex-col gap-2">
             {routes.map((route) => {
               const isActive = pathname === route.href;
               return (
                 <Link
                   key={route.href}
                   href={route.href}
                   className={cn(
                     "flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                     isActive 
                       ? "bg-primary text-white" 
                       : "text-muted-foreground hover:bg-white/5 hover:text-white"
                   )}
                 >
                   <route.icon className="h-5 w-5" />
                   {route.label}
                 </Link>
               );
             })}
          </nav>
          
          <Button 
            onClick={() => signOut()}
            variant="outline" 
            className="mt-auto border-white/10 bg-transparent text-muted-foreground hover:bg-white/5 hover:text-white"
          >
            Sign Out
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}