"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, Download, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useMotionControl } from "./SmoothScrollProvider";
import type { HeroSceneMode } from "./HeroScene3D";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full items-center justify-center rounded-2xl border border-slate-800/80 bg-[#0d1425]"
      aria-hidden="true"
    >
      <div className="h-44 w-44 rounded-full border border-sky-400/30 bg-sky-500/10 blur-[1px]" />
    </div>
  ),
});

interface HeroStageProps {
  onOpenCommand: () => void;
}

const SCENE_MODES: Array<{
  id: HeroSceneMode;
  label: string;
  caption: string;
  metric: string;
}> = [
  {
    id: "signal",
    label: "AI, ML & Signal Lab",
    caption: "Harmonic displacement modeling neural topologies, speech/CV/NLP pipelines, and AI agents.",
    metric: "ML/RL · CV · NLP · Speech · Agents",
  },
  {
    id: "architecture",
    label: "Clean Architecture",
    caption: "Bounded contexts across ASP.NET Core, Django, FastAPI & React.",
    metric: "DDD · Repository · Unit of Work · JWT",
  },
  {
    id: "devops",
    label: "DevOps & Edge",
    caption: "Self-owned production loops: Docker, Nginx, CI/CD & Cloudflare.",
    metric: "Cafochino Team Lead · Zero-Downtime",
  },
];

export function HeroStage({ onOpenCommand }: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [sceneMode, setSceneMode] = useState<HeroSceneMode>("signal");
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const { effectiveReducedMotion, scrollToId } = useMotionControl();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (effectiveReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roleRotator.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [effectiveReducedMotion]);

  const activeMode = SCENE_MODES.find((m) => m.id === sceneMode) ?? SCENE_MODES[0];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#090e1a]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: Editorial Display Typography & Value Proposition */}
        <div className="lg:col-span-7">
          <h1 className="font-display text-5xl font-extrabold tracking-[-0.035em] text-slate-50 sm:text-6xl lg:text-7xl">
            {PROFILE.name}
          </h1>

          <p className="mt-4 min-h-7 font-mono-tech text-sm font-medium text-[#38bdf8] sm:text-base">
            $ {PROFILE.roleRotator[roleIndex]}
          </p>

          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.headlineBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToId("work")}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-2.5 text-sm font-bold text-[#060913] transition-colors hover:bg-sky-300"
            >
              <span>Explore Flagship Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-slate-800"
            >
              <Terminal className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <span>Interactive Terminal</span>
            </button>

            <a
              href={PROFILE.cvHref}
              download="Ali_Taherzadeh_CV.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-800 bg-[#0d1425] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-50"
            >
              <Download className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
          </div>

          <blockquote className="mt-10 max-w-xl border-l border-slate-700/80 pl-4 text-sm text-slate-400">
            &ldquo;{PROFILE.motto}&rdquo;
            <footer className="mt-1 font-mono-tech text-xs text-slate-500">
              — {PROFILE.mottoAuthor}
            </footer>
          </blockquote>
        </div>

        {/* Right: Interactive 3D WebGL Shader Instrument */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#060913]">
            <div className="brand-hairline h-[2px] w-full" aria-hidden="true" />

            <div className="instrument-grid relative h-[340px] w-full sm:h-[390px]">
              <HeroScene3D
                mode={sceneMode}
                reducedMotion={effectiveReducedMotion}
                isVisible={isHeroVisible}
              />

              <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-lg border border-slate-800/90 bg-[#090e1a]/85 px-2.5 py-1 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                <span className="font-mono-tech text-[11px] text-slate-300 tabular-nums">
                  GLSL // {activeMode.id.toUpperCase()}
                </span>
              </div>

              <div className="pointer-events-none absolute right-3 bottom-3 rounded-lg border border-slate-800/90 bg-[#090e1a]/85 px-2.5 py-1 font-mono-tech text-[11px] text-slate-400 backdrop-blur-sm">
                Move pointer to perturb field
              </div>
            </div>

            <div className="border-t border-slate-800/90 bg-[#0b1120] p-4">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="3D simulation mode">
                {SCENE_MODES.map((m) => {
                  const active = m.id === sceneMode;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSceneMode(m.id)}
                      aria-pressed={active}
                      className={`min-h-8 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? "bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50"
                          : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{activeMode.caption}</p>
              <p className="mt-1 font-mono-tech text-[11px] text-slate-500">{activeMode.metric}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
