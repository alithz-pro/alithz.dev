"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Activity, Bot, Pause, Play, Radio, ServerCog, Sparkles } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 1. Jet Engine Hospital — Simulated NASA C-MAPSS RUL + Conformal Scrubber   */
/* -------------------------------------------------------------------------- */
export function JetEngineRulLab() {
  const [cycle, setCycle] = useState(118);

  const telemetry = useMemo(() => {
    const maxCycle = 200;
    const progress = cycle / maxCycle;
    const rul = Math.max(0, Math.round((1 - progress) * 185 - Math.pow(progress, 2) * 14));
    const conformalMargin = Math.round(8 + progress * 14);
    const anomalyScore = Math.min(0.99, Number((0.08 + Math.pow(progress, 2.2) * 0.89).toFixed(2)));

    let policy: "CONTINUE" | "INSPECT" | "STOP" = "CONTINUE";
    let policyStyle = "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/40";
    if (rul <= 28 || anomalyScore >= 0.72) {
      policy = "STOP";
      policyStyle = "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/40";
    } else if (rul <= 75 || anomalyScore >= 0.42) {
      policy = "INSPECT";
      policyStyle = "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/40";
    }

    // Generate clean SVG polyline points for RUL degradation curve
    const points: string[] = [];
    for (let i = 0; i <= 20; i++) {
      const c = i * 10;
      const p = c / maxCycle;
      const val = Math.max(0, (1 - p) * 185 - Math.pow(p, 2) * 14);
      const x = (c / maxCycle) * 280;
      const y = 84 - (val / 190) * 74;
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    const markerX = (cycle / maxCycle) * 280;
    const markerY = 84 - (rul / 190) * 74;

    return {
      rul,
      conformalLow: Math.max(0, rul - conformalMargin),
      conformalHigh: rul + conformalMargin,
      anomalyScore,
      policy,
      policyStyle,
      points: points.join(" "),
      markerX,
      markerY,
    };
  }, [cycle]);

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060913] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold text-slate-200">
            Simulated NASA C-MAPSS Telemetry
          </span>
        </div>
        <span className={`rounded-md px-2.5 py-0.5 font-mono-tech text-xs font-bold ${telemetry.policyStyle}`}>
          POLICY: {telemetry.policy}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-lg border border-slate-800/80 bg-[#090e1a] p-3">
        <svg viewBox="0 0 280 92" className="h-24 w-full" role="img" aria-label="Remaining Useful Life degradation curve">
          <line x1="0" y1="68" x2="280" y2="68" stroke="rgba(251,113,133,0.35)" strokeDasharray="3 3" />
          <polyline
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={telemetry.points}
          />
          <circle cx={telemetry.markerX} cy={telemetry.markerY} r="4.5" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2" />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono-tech tabular-nums">
        <div className="rounded-lg border border-slate-800 bg-[#090e1a] p-2">
          <p className="text-[10px] text-slate-400">Pred. RUL</p>
          <p className="text-sm font-bold text-slate-100">{telemetry.rul} cyc</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#090e1a] p-2">
          <p className="text-[10px] text-slate-400">90% Conformal</p>
          <p className="text-sm font-bold text-sky-300">
            [{telemetry.conformalLow}, {telemetry.conformalHigh}]
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#090e1a] p-2">
          <p className="text-[10px] text-slate-400">Anomaly</p>
          <p className="text-sm font-bold text-violet-300">{telemetry.anomalyScore.toFixed(2)}</p>
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between font-mono-tech text-[11px] text-slate-400">
          <label htmlFor="jet-cycle-slider">Scrub Engine Cycle</label>
          <span className="tabular-nums text-slate-200">t = {cycle} / 200</span>
        </div>
        <input
          id="jet-cycle-slider"
          type="range"
          min={10}
          max={198}
          value={cycle}
          onChange={(e) => setCycle(Number(e.target.value))}
          className="mt-1.5 w-full accent-[#38bdf8]"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Iranian Classical Dastgah AI — Acoustic Spectrogram & Modal Synth       */
/* -------------------------------------------------------------------------- */
const DASTGAH_PROFILES = {
  shur: { label: "Shur (شور)", freqs: [261.63, 286.0, 311.13, 349.23, 392.0], color: "#38bdf8" },
  mahour: { label: "Mahour (ماهور)", freqs: [261.63, 293.66, 329.63, 349.23, 392.0], color: "#818cf8" },
  homayoun: { label: "Homayoun (همایون)", freqs: [261.63, 286.0, 329.63, 349.23, 392.0], color: "#c084fc" },
} as const;

type DastgahKey = keyof typeof DASTGAH_PROFILES;

export function DastgahSpectrogramLab() {
  const [dastgah, setDastgah] = useState<DastgahKey>("shur");
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const profile = DASTGAH_PROFILES[dastgah];

    const renderFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle dark instrument background
      ctx.fillStyle = "#090e1a";
      ctx.fillRect(0, 0, w, h);

      // Draw harmonic frequency bars
      const bars = 28;
      const barW = w / bars;
      for (let i = 0; i < bars; i++) {
        const fFactor = profile.freqs[i % profile.freqs.length] / 392;
        const wave = Math.sin(phaseRef.current * 2.2 + i * 0.45) * 0.5 + 0.5;
        const amp = (0.28 + wave * 0.55 * fFactor) * (playing ? 1.0 : 0.65);
        const bh = Math.max(6, amp * (h - 14));

        ctx.fillStyle = i % 3 === 0 ? profile.color : "rgba(129, 140, 248, 0.55)";
        ctx.fillRect(i * barW + 2, h - bh - 4, barW - 4, bh);
      }

      if (playing) {
        phaseRef.current += 0.045;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [dastgah, playing]);

  const toggleAudioPreview = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    setPlaying(true);

    // Play a gentle synthesized modal arpeggio illustrating microtonal pitch contour
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") void ctx.resume();

      const freqs = DASTGAH_PROFILES[dastgah].freqs;
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.24;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.055, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.36);
      });

      window.setTimeout(() => {
        setPlaying(false);
      }, freqs.length * 240 + 380);
    } catch {
      // Visual spectrogram still animates cleanly if AudioContext is blocked
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060913] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Radio className="h-4 w-4 text-violet-300" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold text-slate-200">
            Interactive Acoustic &amp; Modal Visualizer
          </span>
        </div>

        <button
          type="button"
          onClick={toggleAudioPreview}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-violet-400/40 bg-violet-500/15 px-2.5 py-1 font-mono-tech text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/25"
        >
          {playing ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stop Tone</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Audition Scale</span>
            </>
          )}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={360}
        height={96}
        className="mt-3 h-24 w-full rounded-lg border border-slate-800/80"
        aria-label={`Simulated spectral profile for ${DASTGAH_PROFILES[dastgah].label}`}
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select Dastgah modal demo">
          {(Object.keys(DASTGAH_PROFILES) as DastgahKey[]).map((key) => {
            const active = key === dastgah;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setDastgah(key)}
                aria-pressed={active}
                className={`min-h-8 rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors ${
                  active
                    ? "bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50"
                    : "bg-slate-900 text-slate-400 hover:text-slate-200"
                }`}
              >
                {DASTGAH_PROFILES[key].label}
              </button>
            );
          })}
        </div>
        <span className="font-mono-tech text-[11px] text-slate-500">
          Synthetic audio illustration
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Cafochino — Architecture & RAG Pipeline Toggle                          */
/* -------------------------------------------------------------------------- */
export function CafochinoArchLab() {
  const [view, setView] = useState<"infra" | "rag">("infra");

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060913] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ServerCog className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold text-slate-200">
            Production Architecture Inspector
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-800 bg-[#090e1a] p-0.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={view === "infra"}
            onClick={() => setView("infra")}
            className={`rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors ${
              view === "infra" ? "bg-emerald-500/20 text-emerald-300" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Edge &amp; Docker
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "rag"}
            onClick={() => setView("rag")}
            className={`rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors ${
              view === "rag" ? "bg-sky-500/20 text-sky-300" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            RAG &amp; Recommender
          </button>
        </div>
      </div>

      {view === "infra" ? (
        <div className="mt-3 grid grid-cols-2 gap-2 font-mono-tech text-xs sm:grid-cols-4">
          {[
            { step: "01", name: "Cloudflare", sub: "DNS · CDN · TLS" },
            { step: "02", name: "Nginx Proxy", sub: "Routing · Static" },
            { step: "03", name: "Docker Compose", sub: "Django + React" },
            { step: "04", name: "PostgreSQL", sub: "ACID · Vector DB" },
          ].map((node) => (
            <div key={node.step} className="rounded-lg border border-slate-800 bg-[#090e1a] p-2.5">
              <p className="text-[10px] text-emerald-400">{node.step}</p>
              <p className="mt-0.5 font-semibold text-slate-100">{node.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{node.sub}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2 font-mono-tech text-xs sm:grid-cols-3">
          {[
            { title: "Intent & Context", desc: "User vibe, neighborhood & social preferences embedded." },
            { title: "Vector Retrieval", desc: "Semantic matching over indexed cafe metadata & reviews." },
            { title: "Grounded Response", desc: "LLM chatbot + personalized ranking with zero hallucinated venues." },
          ].map((node) => (
            <div key={node.title} className="rounded-lg border border-slate-800 bg-[#090e1a] p-2.5">
              <p className="font-semibold text-sky-300">{node.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{node.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. OMERTA — Multi-Agent AI Mafia Game Decision Loop Inspector              */
/* -------------------------------------------------------------------------- */
const OMERTA_AGENTS = [
  {
    id: "godfather",
    name: "Agent Don (Mafia)",
    persona: "Calculated Diplomat",
    dayStance: "Deflects suspicion onto quiet town players while mirroring consensus.",
    nightAction: "Coordinates silent elimination target with high-credibility cover.",
    trustScore: "0.78",
  },
  {
    id: "detective",
    name: "Agent Investigator",
    persona: "Bayesian Analyst",
    dayStance: "Cross-checks voting contradictions across previous council rounds.",
    nightAction: "Queries alignment signal on top-entropy suspect.",
    trustScore: "0.91",
  },
  {
    id: "human",
    name: "Human Player",
    persona: "Unscripted Wildcard",
    dayStance: "Injects unpredictable persuasion & social bluffing into the agent loop.",
    nightAction: "Acts outside LLM priors, forcing agents to re-evaluate belief states.",
    trustScore: "0.54",
  },
];

export function OmertaAgentLab() {
  const [phase, setPhase] = useState<"day" | "night">("day");
  const [selectedAgent, setSelectedAgent] = useState(OMERTA_AGENTS[0].id);
  const current = OMERTA_AGENTS.find((a) => a.id === selectedAgent) ?? OMERTA_AGENTS[0];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060913] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-rose-300" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold text-slate-200">
            OMERTA Multi-Agent Loop Preview
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-800 bg-[#090e1a] p-0.5" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={phase === "day"}
            onClick={() => setPhase("day")}
            className={`rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors ${
              phase === "day" ? "bg-sky-500/20 text-sky-300" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Day Council
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={phase === "night"}
            onClick={() => setPhase("night")}
            className={`rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors ${
              phase === "night" ? "bg-rose-500/20 text-rose-300" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Night Phase
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label="Select OMERTA participant">
        {OMERTA_AGENTS.map((agent) => {
          const active = agent.id === selectedAgent;
          return (
            <button
              key={agent.id}
              type="button"
              onClick={() => setSelectedAgent(agent.id)}
              aria-pressed={active}
              className={`rounded-lg border px-3 py-2 text-left font-mono-tech text-xs transition-colors ${
                active
                  ? "border-sky-400/50 bg-sky-500/15 text-slate-100"
                  : "border-slate-800 bg-[#090e1a] text-slate-300 hover:border-slate-700"
              }`}
            >
              <p className="font-semibold">{agent.name}</p>
              <p className="mt-0.5 text-[10px] text-slate-400">{agent.persona}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-slate-800 bg-[#090e1a] p-3 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-[11px] text-sky-300">
            {phase === "day" ? "Public Council Reasoning" : "Covert Night Strategy"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {phase === "day" ? current.dayStance : current.nightAction}
          </p>
        </div>
        <div className="shrink-0 rounded-md border border-slate-800 bg-[#060913] px-2.5 py-1.5 text-center font-mono-tech tabular-nums">
          <p className="text-[10px] text-slate-400">Credibility</p>
          <p className="text-xs font-bold text-emerald-300">{current.trustScore}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Social-Commerce Storefront Builder — LLM Catalog Extractor Preview      */
/* -------------------------------------------------------------------------- */
export function SocialCommerceLab() {
  const [parsed, setParsed] = useState(true);

  return (
    <div className="rounded-xl border border-slate-800 bg-[#060913] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold text-slate-200">
            LLM Catalog Extraction Demo
          </span>
        </div>

        <button
          type="button"
          onClick={() => setParsed((prev) => !prev)}
          className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 font-mono-tech text-xs text-sky-200 transition-colors hover:bg-sky-500/25"
        >
          {parsed ? "View Raw Social Post" : "Run LLM Extractor →"}
        </button>
      </div>

      {!parsed ? (
        <div className="mt-3 rounded-lg border border-slate-800 bg-[#090e1a] p-3 font-mono-tech text-xs leading-relaxed text-slate-300">
          <p className="text-slate-500">@tehran.roastery · Instagram Caption</p>
          <p className="mt-1">
            &ldquo;Fresh Single-Origin Ethiopia Guji 250g beans! Medium roast, notes of bergamot &amp; jasmine. 480T — DM for sizes (250g / 1kg).&rdquo;
          </p>
        </div>
      ) : (
        <div className="mt-3 flex flex-col justify-between gap-3 rounded-lg border border-slate-800 bg-[#090e1a] p-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-100">Ethiopia Guji Single-Origin</p>
            <p className="mt-0.5 text-xs text-slate-400">
              Roast: Medium · Tasting: Bergamot, Jasmine · Variants: 250g, 1kg
            </p>
          </div>
          <span className="shrink-0 rounded-md bg-emerald-500/15 px-2.5 py-1 font-mono-tech text-xs font-semibold text-emerald-300">
            Storefront Ready ✓
          </span>
        </div>
      )}
    </div>
  );
}
