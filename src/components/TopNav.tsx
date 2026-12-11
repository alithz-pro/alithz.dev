"use client";

import React from "react";
import { Pause, Play, Terminal } from "lucide-react";
import { useMotionControl } from "./SmoothScrollProvider";

interface TopNavProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { id: "identity", label: "Overview" },
  { id: "work", label: "Projects & Labs" },
  { id: "journey", label: "Research & Teaching" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function TopNav({ onOpenCommand }: TopNavProps) {
  const { motionPaused, effectiveReducedMotion, toggleMotion, scrollToId } = useMotionControl();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#090e1a]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="flex items-center gap-2.5 rounded-lg px-2 py-1 text-left transition-colors hover:bg-slate-800/60"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!effectiveReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-65" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-slate-50">
              alithz.dev
            </span>
          </button>
          <span className="hidden rounded-full border border-slate-800 bg-slate-900/90 px-2.5 py-0.5 font-mono-tech text-[11px] text-slate-400 md:inline-flex">
            SBU // CS · GPA 17.80
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(item.id);
                  }}
                  className="inline-flex min-h-9 items-center rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-sky-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMotion}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
            title={motionPaused ? "Resume 3D and scroll animations" : "Pause 3D and scroll animations"}
          >
            {motionPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                <span className="hidden sm:inline">Play Motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span className="hidden sm:inline">Pause Motion</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/20"
          >
            <Terminal className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>Console</span>
            <kbd className="hidden rounded border border-sky-400/30 bg-[#090e1a] px-1.5 py-0.5 font-mono-tech text-[10px] text-sky-300 sm:inline">
              Ctrl K
            </kbd>
          </button>
        </div>
      </div>
    </header>
  );
}
