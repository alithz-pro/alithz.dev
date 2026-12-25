"use client";

import React, { useState } from "react";
import { ArrowUpRight, Cpu, GitBranch, GraduationCap, Layers, Server } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const PIPELINE_STAGES = [
  {
    id: "git",
    label: "GitHub CI/CD",
    detail: "Automated linting, typed builds, and release pipelines via GitHub Actions.",
  },
  {
    id: "docker",
    label: "Docker",
    detail: "Containerized Django, FastAPI, React, and PostgreSQL services for reproducible deploys.",
  },
  {
    id: "nginx",
    label: "Nginx Proxy",
    detail: "Reverse-proxy routing, SSL/TLS termination, static caching, and upstream health checks.",
  },
  {
    id: "cloudflare",
    label: "Cloudflare Edge",
    detail: "DNS management, CDN caching, edge security rules, and domain lifecycle ownership.",
  },
];

export function BentoIdentity() {
  const [activeStage, setActiveStage] = useState(PIPELINE_STAGES[0].id);
  const currentStage = PIPELINE_STAGES.find((s) => s.id === activeStage) ?? PIPELINE_STAGES[0];

  return (
    <section
      id="identity"
      className="border-b border-[var(--border-subtle)] bg-[#090e1a] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
            Engineering Across Four Disciplines
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Shipping production platforms, owning Linux/Docker infrastructure, researching acoustic AI, and mentoring CS cohorts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Card 1 (7 cols): Production Full-Stack & Clean Architecture */}
          <article className="scroll-reveal-card flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1425] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sky-300">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-slate-50">
                    Technical Team Lead &amp; Clean Architecture
                  </h3>
                </div>
                <a
                  href="https://cafochino.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono-tech text-xs text-sky-300 transition-colors hover:border-sky-400/50"
                >
                  <span>cafochino.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-slate-300">
                Leading engineering for <strong className="font-semibold text-slate-100">Cafochino</strong> at Noavaran Hoosh Beheshti (under Senior Lead Dr. Saeed Reza Kheradpisheh), shipping Django, React, and PostgreSQL features alongside ASP.NET Core / EF Core platforms structured with Domain-Driven Design (DDD), Repository, and Unit of Work patterns.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/90 pt-5 sm:grid-cols-4">
              <div>
                <p className="font-mono-tech text-xs text-slate-400">Backend</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">Django · .NET · FastAPI</p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-slate-400">Frontend</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">React · TS · Zustand</p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-slate-400">MFT C# / ASP.NET</p>
                <p className="mt-1 font-mono-tech text-sm font-semibold text-[#22c55e] tabular-nums">
                  100 / 100
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-slate-400">SQL Server</p>
                <p className="mt-1 font-mono-tech text-sm font-semibold text-sky-300 tabular-nums">
                  90 / 100
                </p>
              </div>
            </div>
          </article>

          {/* Card 2 (5 cols): Interactive DevOps Pipeline */}
          <article className="scroll-reveal-card flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1425] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 text-emerald-400">
                <Server className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-slate-50">
                  End-to-End DevOps Ownership
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Select a stage to inspect production infrastructure responsibilities:
              </p>

              <div
                className="mt-4 grid grid-cols-2 gap-2"
                role="group"
                aria-label="DevOps pipeline stages"
              >
                {PIPELINE_STAGES.map((stage, idx) => {
                  const active = stage.id === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStage(stage.id)}
                      aria-pressed={active}
                      className={`flex min-h-9 items-center justify-between gap-2 rounded-lg px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                        active
                          ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50"
                          : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      <span className="truncate">{stage.label}</span>
                      <span className="text-[10px] text-slate-500 tabular-nums">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-800 bg-[#060913] p-3.5">
              <p className="font-mono-tech text-xs font-semibold text-emerald-300">
                {currentStage.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{currentStage.detail}</p>
            </div>
          </article>

          {/* Card 3 (5 cols): Academic Rigor & Teaching */}
          <article className="scroll-reveal-card rounded-2xl border border-slate-800 bg-[#0d1425] p-6 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-violet-300">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-slate-50">
                Academic Foundation &amp; Mentorship
              </h3>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                <dt className="text-slate-400">SBU CS Cumulative GPA</dt>
                <dd className="font-mono-tech font-semibold text-slate-100 tabular-nums">
                  {PROFILE.education.gpa}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                <dt className="text-slate-400">University TA Appointments</dt>
                <dd className="font-mono-tech font-semibold text-sky-300 tabular-nums">
                  6 Courses (C++ · Java · DSA · TOC)
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-800/70 pb-2.5">
                <dt className="text-slate-400">English Proficiency</dt>
                <dd className="font-mono-tech font-semibold text-slate-100 tabular-nums">
                  IELTS 7.5 (CEFR C1)
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-400">High School Cohort Rank</dt>
                <dd className="font-mono-tech font-semibold text-slate-100 tabular-nums">
                  19.73 / 20 · Top 5
                </dd>
              </div>
            </dl>
          </article>

          {/* Card 4 (7 cols): Applied AI & Audio Signal Research */}
          <article className="scroll-reveal-card flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1425] p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-indigo-300">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-slate-50">
                    Applied AI, Machine Learning &amp; Agents
                  </h3>
                </div>
                <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 font-mono-tech text-[11px] text-indigo-200">
                  ML / RL · CV · NLP · Agents
                </span>
              </div>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-slate-300">
                Working across <strong className="font-semibold text-slate-100">ML/RL, Computer Vision, NLP, Speech &amp; Signal Processing, and AI Agents</strong>—from production RAG, Vector DBs, and recommender systems at Noavaran Hoosh Beheshti to conformal-prediction ML on NASA C-MAPSS and acoustic/speech research at SBU Cyberspace Research Institute (manuscript in prep).
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {[
                "ML & RL",
                "Computer Vision",
                "NLP & LLMs",
                "Speech & Signal",
                "AI Agents & RAG",
                "PyTorch · scikit-learn",
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060913] px-3 py-1.5 font-mono-tech text-xs text-slate-300"
                >
                  <GitBranch className="h-3 w-3 text-[#38bdf8]" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
