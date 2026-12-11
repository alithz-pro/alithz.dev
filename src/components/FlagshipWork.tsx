"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Award, ExternalLink, Gamepad2, X } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import {
  CafochinoArchLab,
  DastgahSpectrogramLab,
  JetEngineRulLab,
  OmertaAgentLab,
  SocialCommerceLab,
} from "./InteractiveLabs";

const CATEGORY_FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: "all", label: "All Flagship Work" },
  { id: "fullstack-devops", label: "Full-Stack & DevOps" },
  { id: "ai-signal", label: "AI & Signal Processing" },
];

function renderLab(lab?: ProjectItem["interactiveLab"]) {
  switch (lab) {
    case "cafochino-arch":
      return <CafochinoArchLab />;
    case "omerta-agents":
      return <OmertaAgentLab />;
    case "jet-engine-rul":
      return <JetEngineRulLab />;
    case "dastgah-spectrogram":
      return <DastgahSpectrogramLab />;
    case "social-commerce-parser":
      return <SocialCommerceLab />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* Playable Mini Tetris Easter Egg honoring 2nd Place C++ CLI Project Award   */
/* -------------------------------------------------------------------------- */
const TETROMINOES = [
  [[1, 1, 1, 1]],
  [
    [1, 1],
    [1, 1],
  ],
  [
    [0, 1, 0],
    [1, 1, 1],
  ],
  [
    [1, 0, 0],
    [1, 1, 1],
  ],
  [
    [0, 0, 1],
    [1, 1, 1],
  ],
];

function TetrisCliModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const COLS = 10;
  const ROWS = 16;
  const CELL = 20;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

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
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    let piece = {
      shape: TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)],
      x: 3,
      y: 0,
    };
    let isOver = false;

    const collides = (shape: number[][], ox: number, oy: number) => {
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
          if (!shape[r][c]) continue;
          const nx = ox + c;
          const ny = oy + r;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    };

    const rotate = (shape: number[][]) =>
      shape[0].map((_, idx) => shape.map((row) => row[idx]).reverse());

    const draw = () => {
      const ctx = canvasRef.current?.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#060913";
      ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

      ctx.strokeStyle = "rgba(148,163,184,0.08)";
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * CELL, 0);
        ctx.lineTo(x * CELL, ROWS * CELL);
        ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * CELL);
        ctx.lineTo(COLS * CELL, y * CELL);
        ctx.stroke();
      }

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (board[r][c]) {
            ctx.fillStyle = "#818cf8";
            ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
          }
        }
      }

      ctx.fillStyle = "#38bdf8";
      for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {
          if (piece.shape[r][c]) {
            ctx.fillRect((piece.x + c) * CELL + 1, (piece.y + r) * CELL + 1, CELL - 2, CELL - 2);
          }
        }
      }
    };

    const lockAndSpawn = () => {
      for (let r = 0; r < piece.shape.length; r++) {
        for (let c = 0; c < piece.shape[r].length; c++) {
          if (piece.shape[r][c] && piece.y + r >= 0) {
            board[piece.y + r][piece.x + c] = 1;
          }
        }
      }
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((v) => v === 1)) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(0));
          cleared++;
          r++;
        }
      }
      if (cleared > 0) setScore((s) => s + cleared * 100);

      piece = {
        shape: TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)],
        x: 3,
        y: 0,
      };
      if (collides(piece.shape, piece.x, piece.y)) {
        isOver = true;
        setGameOver(true);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isOver) return;
      if (e.key === "ArrowLeft" && !collides(piece.shape, piece.x - 1, piece.y)) {
        e.preventDefault();
        piece.x -= 1;
      } else if (e.key === "ArrowRight" && !collides(piece.shape, piece.x + 1, piece.y)) {
        e.preventDefault();
        piece.x += 1;
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!collides(piece.shape, piece.x, piece.y + 1)) piece.y += 1;
        else lockAndSpawn();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const rotated = rotate(piece.shape);
        if (!collides(rotated, piece.x, piece.y)) piece.shape = rotated;
      }
      draw();
    };

    window.addEventListener("keydown", onKeyDown);
    draw();
    const timer = window.setInterval(() => {
      if (isOver) return;
      if (!collides(piece.shape, piece.x, piece.y + 1)) {
        piece.y += 1;
      } else {
        lockAndSpawn();
      }
      draw();
    }, 450);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="tetris-modal-title"
      className="m-auto w-[min(92vw,24rem)] rounded-2xl border border-slate-700 bg-[#0b1120] p-5 text-slate-100 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h1 id="tetris-modal-title" className="font-display text-base font-bold text-slate-50">
            Tetris CLI Tribute (Web Canvas)
          </h1>
          <p className="font-mono-tech text-[11px] text-amber-300">
            2nd Place Award · SBU Basic Programming
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close Tetris dialog"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <div className="mb-2 flex w-full items-center justify-between font-mono-tech text-xs">
          <span className="text-slate-400">Arrow keys to move / rotate</span>
          <span className="font-bold text-[#38bdf8] tabular-nums">Score: {score}</span>
        </div>
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          className="rounded-lg border border-slate-800"
        />
        {gameOver && (
          <p className="mt-3 font-mono-tech text-xs font-semibold text-rose-300">
            Game Over — close and reopen to restart.
          </p>
        )}
      </div>
    </dialog>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Flagship Projects + Archive Section                                   */
/* -------------------------------------------------------------------------- */
export function FlagshipWork() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [tetrisOpen, setTetrisOpen] = useState(false);
  const [tetrisSession, setTetrisSession] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return FLAGSHIP_PROJECTS;
    return FLAGSHIP_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const handleFilterChange = (next: ProjectCategory) => {
    if (next === filter) return;
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      const transition = (
        document as Document & { startViewTransition: (cb: () => void) => { finished: Promise<void> } }
      ).startViewTransition(() => {
        setFilter(next);
      });
      transition.finished.finally(() => {
        headingRef.current?.focus();
      });
    } else {
      setFilter(next);
    }
  };

  return (
    <section
      id="work"
      className="border-b border-[var(--border-subtle)] bg-[#060913] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-3xl font-bold tracking-[-0.025em] text-slate-50 sm:text-4xl focus:outline-none"
            >
              Flagship Systems &amp; Interactive Labs
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
              Production software, conformal ML telemetry, and SBU acoustic AI research—paired with interactive simulations you can inspect directly below.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
            {CATEGORY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#38bdf8] text-[#060913]"
                      : "border border-slate-800 bg-[#0d1425] text-slate-300 hover:border-slate-700 hover:text-slate-100"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Case Studies */}
        <div className="mt-10 space-y-6">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              style={{ viewTransitionName: `project-card-${project.id}` }}
              className="scroll-reveal-card overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1425]"
            >
              <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
                <div className={project.interactiveLab ? "lg:col-span-6" : "lg:col-span-12"}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.badge && (
                      <span className="rounded-md bg-sky-500/15 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-sky-300">
                        {project.badge}
                      </span>
                    )}
                    <span className="font-mono-tech text-xs text-slate-400 tabular-nums">
                      {project.period}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-slate-50">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-[#38bdf8] hover:underline"
                        >
                          <span>Live Platform</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium text-slate-300 hover:text-sky-300"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-1 text-sm font-medium text-slate-400">
                    {project.subtitle} · {project.org}
                  </p>

                  <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {project.architectureHighlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-[#060913] px-2.5 py-1 font-mono-tech text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.interactiveLab && (
                  <div className="flex flex-col justify-center lg:col-span-6">
                    {renderLab(project.interactiveLab)}
                  </div>
                )}
              </div>

              {idx === 0 && <div className="brand-hairline h-[1px] w-full opacity-50" aria-hidden="true" />}
            </article>
          ))}
        </div>

        {/* Awarded & Systems Engineering Archive */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-slate-100">
              Systems &amp; University Award Archive
            </h3>
            <button
              type="button"
              onClick={() => {
                setTetrisSession((s) => s + 1);
                setTetrisOpen(true);
              }}
              className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 font-mono-tech text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>Play Tetris CLI Tribute</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ARCHIVE_PROJECTS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0b1120] p-5"
              >
                <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-slate-100">{item.title}</h4>
                    <div className="flex items-center gap-3">
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-tech text-xs text-sky-300 hover:underline"
                        >
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                      <span className="font-mono-tech text-xs text-slate-400 tabular-nums">
                        {item.year}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 font-mono-tech text-xs text-sky-300">{item.stack}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.note}</p>
                </div>

                {item.award && (
                  <p className="mt-4 inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-amber-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.award}</span>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      <TetrisCliModal key={tetrisSession} open={tetrisOpen} onClose={() => setTetrisOpen(false)} />
    </section>
  );
}
