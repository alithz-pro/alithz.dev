"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Download, Search, Terminal, X } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  EXPERIENCE_TRACKS,
  FLAGSHIP_PROJECTS,
  PROFILE,
  REFERENCES,
  TECH_MATRIX,
} from "@/data/portfolio";
import { useMotionControl } from "./SmoothScrollProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

type PaletteTab = "actions" | "cli";

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cliInputRef = useRef<HTMLInputElement>(null);

  const [tab, setTab] = useState<PaletteTab>("actions");
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<Array<{ cmd: string; output: string[] }>>([
    {
      cmd: "whoami",
      output: [
        `${PROFILE.name} — ${PROFILE.education.degree} @ ${PROFILE.education.university}`,
        `GPA: ${PROFILE.education.gpa} | IELTS: ${PROFILE.education.ielts}`,
        `Roles: Cafochino Team Lead · SBU Music AI Researcher · 6x SBU Teaching Assistant`,
      ],
    },
  ]);

  const { scrollToId, toggleMotion, motionPaused } = useMotionControl();

  // Open / close native <dialog> via showModal() and close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      window.setTimeout(() => {
        if (tab === "actions") inputRef.current?.focus();
        else cliInputRef.current?.focus();
      }, 20);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, tab]);

  // Fallback light-dismiss for browsers without HTMLDialogElement.prototype.closedBy
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const quickActions = useMemo(() => {
    const base = [
      {
        id: "jump-work",
        label: "Jump to Flagship Projects & Interactive Labs",
        hint: "Section",
        run: () => {
          onClose();
          scrollToId("work");
        },
      },
      {
        id: "jump-journey",
        label: "Jump to Research, 6x TA & Pardazeh Design",
        hint: "Section",
        run: () => {
          onClose();
          scrollToId("journey");
        },
      },
      {
        id: "jump-stack",
        label: "Jump to Engineering Stack Matrix",
        hint: "Section",
        run: () => {
          onClose();
          scrollToId("stack");
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Action",
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 2000);
          } catch {
            // Clipboard may be unavailable in restricted contexts
          }
        },
      },
      {
        id: "toggle-motion",
        label: motionPaused ? "Resume 3D & Scroll Animations" : "Pause 3D & Scroll Animations",
        hint: "Motion",
        run: () => toggleMotion(),
      },
      {
        id: "download-cv",
        label: "Download Updated CV (PDF)",
        hint: "File",
        run: () => {
          const link = document.createElement("a");
          link.href = PROFILE.cvHref;
          link.download = "Ali_Taherzadeh_CV.pdf";
          link.click();
        },
      },
      ...FLAGSHIP_PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `${p.title} — ${p.subtitle}`,
        hint: "Project",
        run: () => {
          onClose();
          scrollToId("work");
        },
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q),
    );
  }, [motionPaused, onClose, query, scrollToId, toggleMotion]);

  const executeCli = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === "clear") {
      setCliHistory([]);
      setCliInput("");
      return;
    }

    let output: string[] = [];
    if (lower === "help") {
      output = [
        "Available commands:",
        "  whoami          — academic & engineering summary",
        "  ls projects     — flagship + awarded university projects",
        "  research        — Cyberspace Research Institute & Noavaran Hoosh",
        "  stack --devops  — production infrastructure & backend stack",
        "  teaching        — 6x SBU TA courses & mentorship",
        "  references      — faculty & industry references",
        "  clear           — clear terminal output",
      ];
    } else if (lower === "whoami") {
      output = [
        `${PROFILE.name} (${PROFILE.handle})`,
        `${PROFILE.education.degree}, ${PROFILE.education.university} (${PROFILE.education.period})`,
        `Cumulative GPA: ${PROFILE.education.gpa} | ${PROFILE.education.highSchool}`,
        `Contact: ${PROFILE.email} | github.com/alithz-pro`,
      ];
    } else if (lower === "ls projects" || lower === "projects") {
      output = [
        ...FLAGSHIP_PROJECTS.map((p) => `[FLAGSHIP] ${p.title} (${p.period}) — ${p.stack.slice(0, 5).join(", ")}`),
        ...ARCHIVE_PROJECTS.map(
          (a) => `[ARCHIVE]  ${a.title} (${a.year})${a.award ? ` ★ ${a.award}` : ""}`,
        ),
      ];
    } else if (lower === "research") {
      output = [
        "1. Audio Signal Processing & Music AI — Cyberspace Research Institute, SBU (Dr. Shima Tabibian)",
        "   Manuscript in Prep (2026): 'Automatic Recognition of Iranian Classical Music Dastgahs from Recorded Audio'",
        "2. AI Systems Researcher — Noavaran Hoosh Beheshti (RAG, Vector DBs, Chatbots, Recommenders)",
        "3. Jet Engine Hospital — Multi-task RUL + Conformal Prediction on NASA C-MAPSS",
      ];
    } else if (lower.startsWith("stack")) {
      output = TECH_MATRIX.map((g) => `${g.label}: ${g.items.join(" · ")}`);
    } else if (lower === "teaching") {
      output = EXPERIENCE_TRACKS.filter((t) => t.track === "teaching" || t.track === "leadership").flatMap(
        (t) => [`${t.role} (${t.period})`, ...t.bullets.map((b) => `  - ${b}`)],
      );
    } else if (lower === "references") {
      output = REFERENCES.map(
        (r) =>
          `${r.name} — ${r.title} (${r.affiliation})${r.contact ? ` [${r.contact}]` : ""}${
            r.linkedin ? ` [LinkedIn: ${r.linkedin}]` : ""
          }`,
      );
    } else {
      output = [`Command not found: "${cmd}". Type "help" to list commands.`];
    }

    setCliHistory((prev) => [...prev, { cmd, output }]);
    setCliInput("");
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="palette-title"
      className="m-auto w-[min(94vw,44rem)] rounded-2xl border border-slate-700/80 bg-[#0b1120] p-0 text-slate-100 shadow-2xl"
    >
      <div className="brand-hairline h-[2px] w-full" aria-hidden="true" />
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-3">
          <h1 id="palette-title" className="font-display text-sm font-bold text-slate-100">
            alithz.dev Console
          </h1>
          <div className="flex rounded-lg border border-slate-800 bg-[#060913] p-0.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "actions"}
              onClick={() => setTab("actions")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                tab === "actions" ? "bg-sky-500/20 text-sky-200" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Quick Jump
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "cli"}
              onClick={() => setTab("cli")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                tab === "cli" ? "bg-sky-500/20 text-sky-200" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Terminal className="h-3 w-3" aria-hidden="true" />
              <span>alithz-sh</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close console"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {tab === "actions" ? (
        <div className="p-4">
          <label htmlFor="palette-search" className="visually-hidden">
            Search sections, projects, or actions
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#060913] px-3 py-2">
            <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <input
              ref={inputRef}
              id="palette-search"
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to project, download CV, or copy email..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <ul className="mt-3 max-h-72 space-y-1 overflow-y-auto pr-1">
            {quickActions.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-slate-500">
                No matching actions. Switch to <span className="font-mono-tech text-sky-300">alithz-sh</span> for CLI queries.
              </li>
            ) : (
              quickActions.map((action) => (
                <li key={action.id}>
                  <button
                    type="button"
                    onClick={action.run}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-slate-800/80"
                  >
                    <span className="truncate">{action.label}</span>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono-tech text-[11px] text-slate-400">
                      {action.id === "copy-email" && copiedEmail ? (
                        <span className="inline-flex items-center gap-1 text-[#22c55e]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied
                        </span>
                      ) : action.id === "copy-email" ? (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : action.id === "download-cv" ? (
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <>
                          <span>{action.hint}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      ) : (
        <div className="p-4">
          <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-slate-800 bg-[#060913] p-3 font-mono-tech text-xs">
            {cliHistory.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-sky-300">
                  <span className="text-emerald-400">ali@sbu</span>:~$ {entry.cmd}
                </p>
                {entry.output.map((line, i) => (
                  <p key={i} className="whitespace-pre-wrap text-slate-300">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <form
            className="mt-3 flex items-center gap-2 rounded-xl border border-slate-800 bg-[#060913] px-3 py-2 font-mono-tech text-xs"
            onSubmit={(e) => {
              e.preventDefault();
              executeCli(cliInput);
            }}
          >
            <label htmlFor="cli-command-input" className="text-emerald-400">
              $
            </label>
            <input
              ref={cliInputRef}
              id="cli-command-input"
              type="text"
              value={cliInput}
              onChange={(e) => setCliInput(e.target.value)}
              placeholder="Type help, ls projects, research, stack --devops, teaching, references..."
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-sky-500/20 px-2.5 py-1 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/30"
            >
              Run
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}
