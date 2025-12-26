"use client";

import { SessionProvider } from "next-auth/react";
import EmotionCache from "./EmotionCache"; // Ensure path is correct

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <EmotionCache>
        {children}
      </EmotionCache>
    </SessionProvider>
  );
}