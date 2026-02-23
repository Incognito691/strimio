"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ReactNode } from "react";

interface AppClerkProviderProps {
  children: ReactNode;
}

export function AppClerkProvider({ children }: AppClerkProviderProps) {
  return <ClerkProvider>{children}</ClerkProvider>;
}
