"use client";

import React, { useState } from "react";
import { Award, BookOpen, Compass, Layers } from "lucide-react";
import { EXPERIENCE_TRACKS, VISUAL_CRAFT_ARTIFACTS } from "@/data/portfolio";

export function ScrollytellingTimeline() {
  const [activeArtifact, setActiveArtifact] = useState(VISUAL_CRAFT_ARTIFACTS[0].id);
  const selectedArtifact =
    VISUAL_CRAFT_ARTIFACTS.find((a) => a.id === activeArtifact) ?? VISUAL_CRAFT_ARTIFACTS[0];

  return (
    <section
      id="journey"
      className="border-b border-[var(--border-subtle)] bg-[#090e1a] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Left Column: Summary + Interactive Editorial Shelf */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
                Research, Teaching &amp; Editorial Craft
              </h2>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-slate-300">
                Engineering clarity comes from teaching core CS theory and directing visual publications—from six Shahid Beheshti TA appointments to editing <em className="italic text-slate-100">Pardazeh</em> Student Magazine.
              </p>

              {/* Interactive 3D-Perspective Editorial Shelf (inspired by Shelf Hero) */}
              <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0d1425] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-sky-300">
                    Pardazeh &amp; Visual Leadership Shelf
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-400">
                    Click spine to inspect
                  </span>
                </div>

                <div
                  className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-800/80 bg-[#060913] p-3 sm:grid-cols-4 sm:h-36 sm:items-end"
                  role="group"
                  aria-label="Editorial and design leadership artifacts"
                >
                  {VISUAL_CRAFT_ARTIFACTS.map((item) => {
                    const active = item.id === activeArtifact;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveArtifact(item.id)}
                        aria-pressed={active}
                        style={{
                          borderColor: active ? item.accent : "rgba(148,163,184,0.22)",
                        }}
                        className={`group relative flex min-h-24 w-full flex-col justify-between gap-2 rounded-lg border bg-[#0d1425] p-2.5 text-left transition-transform duration-300 sm:h-full ${
                          active
                            ? "-translate-y-1 sm:-translate-y-2 bg-slate-900"
                            : "hover:-translate-y-1 hover:bg-slate-900/70"
                        }`}
                      >
                        <span
                          className="h-1.5 w-full rounded-full"
                          style={{ backgroundColor: item.accent }}
                          aria-hidden="true"
                        />
                        <span className="font-display text-xs font-bold leading-tight text-slate-100">
                          {item.title}
                        </span>
                        <span className="font-mono-tech text-[10px] text-slate-400 tabular-nums">
                          {item.year}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-slate-800 bg-[#060913] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-slate-100">
                      {selectedArtifact.title}
                    </p>
                    <span className="font-mono-tech text-[11px] text-sky-300">
                      {selectedArtifact.medium}
                    </span>
                  </div>
                  <p className="mt-1 font-mono-tech text-[11px] text-slate-400">
                    {selectedArtifact.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {selectedArtifact.summary}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0d1425] px-4 py-3 text-xs text-slate-300">
                <Award className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <span>
                  <strong className="text-slate-100">SBU Certificate of Appreciation (2024):</strong>{" "}
                  Commended as Team Lead across CS Association Graphics, Magazine &amp; Scientific Activities.
                </span>
              </div>
            </div>
          </div>

          {/* Right Scrolling Column: Structured Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {EXPERIENCE_TRACKS.map((exp) => {
              const Icon =
                exp.track === "teaching"
                  ? BookOpen
                  : exp.track === "leadership"
                    ? Layers
                    : Compass;
              return (
                <article
                  key={exp.id}
                  className="scroll-reveal-card rounded-2xl border border-slate-800 bg-[#0d1425] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-sky-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                        {exp.track}
                      </span>
                    </div>
                    <span className="font-mono-tech text-xs text-slate-400 tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-50">{exp.role}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-400">{exp.org}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
