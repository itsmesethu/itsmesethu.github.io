"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { Navigation } from "@/components/layout/Navigation";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ThemeModal } from "@/theme/ThemeModal";
import { CursorProvider } from "@/components/layout/CursorContext";
import { IntroProvider } from "@/components/layout/IntroContext";
import { Preloader } from "@/components/layout/Preloader";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <CursorProvider>
          <Preloader />
          <GrainOverlay />
          <ScrollProgress />
          <Navigation />
          <CustomCursor />
          <ThemeModal />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </CursorProvider>
      </IntroProvider>
    </MotionConfig>
  );
}
