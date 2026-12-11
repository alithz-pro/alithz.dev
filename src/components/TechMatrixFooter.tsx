"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Code2, Copy, Download, Globe, Mail, Send } from "lucide-react";
import { PROFILE, REFERENCES, TECH_MATRIX } from "@/data/portfolio";

export function TechMatrixFooter() {
  const [activeTab, setActiveTab] = useState(TECH_MATRIX[0].id);
  const [copied, setCopied] = useState(false);
  const [refsOpen, setRefsOpen] = useState(false);

  const selectedGroup = TECH_MATRIX.find((g) => g.id === activeTab) ?? TECH_MATRIX[0];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TECH_MATRIX[(idx + 1) % TECH_MATRIX.length];
      setActiveTab(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TECH_MATRIX[(idx - 1 + TECH_MATRIX.length) % TECH_MATRIX.length];
      setActiveTab(prev.id);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback not needed; mailto remains accessible
    }
  };

  return (
    <>
      <section
        id="stack"
        className="border-b border-[var(--border-subtle)] bg-[#060913] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
              Technical Matrix
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Tools verified across production systems, university coursework, and applied research.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0d1425] p-5 sm:p-7">
            <div
              role="tablist"
              aria-label="Technical skill domains"
              className="flex flex-wrap gap-2 border-b border-slate-800 pb-4"
            >
              {TECH_MATRIX.map((group, idx) => {
                const selected = group.id === activeTab;
                return (
                  <button
                    key={group.id}
                    id={`tab-${group.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`panel-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(group.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-h-10 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-[#38bdf8] text-[#060913]"
                        : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`panel-${selectedGroup.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${selectedGroup.id}`}
              className="mt-6"
            >
              <p className="text-sm text-slate-300">{selectedGroup.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {selectedGroup.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2 font-mono-tech text-xs font-medium text-slate-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Academic & Industry References Disclosure */}
          <div className="mt-8 rounded-2xl border border-slate-800 bg-[#0d1425]">
            <button
              type="button"
              aria-expanded={refsOpen}
              aria-controls="references-list"
              onClick={() => setRefsOpen((prev) => !prev)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <div>
                <span className="font-display text-lg font-bold text-slate-100">
                  Academic &amp; Industry References
                </span>
                <span className="ml-3 font-mono-tech text-xs text-slate-400">
                  4 Faculty &amp; Architect Contacts
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 text-slate-400 transition-transform ${
                  refsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {refsOpen && (
              <div
                id="references-list"
                className="grid grid-cols-1 gap-4 border-t border-slate-800 p-6 sm:grid-cols-2"
              >
                {REFERENCES.map((ref) => (
                  <div key={ref.name} className="rounded-xl border border-slate-800 bg-[#060913] p-4">
                    <p className="font-display text-base font-bold text-slate-100">{ref.name}</p>
                    <p className="mt-1 text-xs text-slate-300">{ref.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{ref.affiliation}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      {ref.contact && (
                        <a
                          href={`mailto:${ref.contact}`}
                          className="inline-block font-mono-tech text-xs text-sky-300 hover:underline"
                        >
                          {ref.contact}
                        </a>
                      )}
                      {ref.linkedin && (
                        <a
                          href={ref.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block font-mono-tech text-xs text-indigo-300 hover:underline"
                        >
                          LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#090e1a] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1425] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl">
                  Let&rsquo;s build systems that scale and think.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                  Open to software engineering leadership, AI/RAG engineering, and signal-processing research collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-2.5 text-sm font-bold text-[#060913] transition-colors hover:bg-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#22c55e]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.cvHref}
                  download="Ali_Taherzadeh_CV.pdf"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-800 bg-[#060913] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-50"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>CV PDF</span>
                </a>
              </div>
            </div>

            <div aria-live="polite" className="visually-hidden">
              {copied ? "Email address copied to clipboard." : ""}
            </div>

            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
              <p className="font-mono-tech">
                {PROFILE.name} · {PROFILE.location} · Built with Next.js, R3F, GLSL &amp; Lenis
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
