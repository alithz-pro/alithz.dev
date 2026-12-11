"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  motionPaused: boolean;
  prefersReducedMotion: boolean;
  effectiveReducedMotion: boolean;
  toggleMotion: () => void;
  scrollToId: (id: string) => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionPaused: false,
  prefersReducedMotion: false,
  effectiveReducedMotion: false,
  toggleMotion: () => {},
  scrollToId: () => {},
});

export function useMotionControl() {
  return useContext(MotionContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [motionPaused, setMotionPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePref = () => setPrefersReducedMotion(mql.matches);
    updatePref();
    mql.addEventListener("change", updatePref);
    return () => mql.removeEventListener("change", updatePref);
  }, []);

  const effectiveReducedMotion = motionPaused || prefersReducedMotion;

  useEffect(() => {
    if (effectiveReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [effectiveReducedMotion]);

  const toggleMotion = useCallback(() => {
    setMotionPaused((prev) => !prev);
  }, []);

  const scrollToId = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (lenisRef.current && !effectiveReducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -84 });
      } else {
        target.scrollIntoView({ behavior: effectiveReducedMotion ? "auto" : "smooth" });
      }
    },
    [effectiveReducedMotion],
  );

  return (
    <MotionContext.Provider
      value={{
        motionPaused,
        prefersReducedMotion,
        effectiveReducedMotion,
        toggleMotion,
        scrollToId,
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}
