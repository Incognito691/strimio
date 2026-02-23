"use client";

import { ReactNode } from "react";
import { ModernSidebar } from "@/components/layout/modern-sidebar";
import { Header } from "@/components/layout/header";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen relative">
      {/* Desktop Sidebar */}
      <ModernSidebar />

      {/* Main Content Area - No left padding since sidebar is fixed overlay */}
      <div className="flex-1 w-full">
        <Header />
        
        <main className="min-h-[calc(100vh-5rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
