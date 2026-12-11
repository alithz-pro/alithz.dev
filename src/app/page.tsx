"use client";

import React, { useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TopNav } from "@/components/TopNav";
import { HeroStage } from "@/components/HeroStage";
import { BentoIdentity } from "@/components/BentoIdentity";
import { FlagshipWork } from "@/components/FlagshipWork";
import { ScrollytellingTimeline } from "@/components/ScrollytellingTimeline";
import { TechMatrixFooter } from "@/components/TechMatrixFooter";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col">
        <TopNav onOpenCommand={() => setCommandOpen(true)} />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroStage onOpenCommand={() => setCommandOpen(true)} />
          <BentoIdentity />
          <FlagshipWork />
          <ScrollytellingTimeline />
          <TechMatrixFooter />
        </main>
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    </SmoothScrollProvider>
  );
}
