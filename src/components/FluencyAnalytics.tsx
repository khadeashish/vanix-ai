"use client";

import React from "react";
import { Volume2, Flame, Trophy, ShieldAlert, CheckCircle2 } from "lucide-react";
import { speakText } from "@/lib/speechEngine";

export interface FluencyScores {
  clarity: number;
  fluency: number;
  grammar: number;
  vocab: number;
  confidence: number;
}

export interface MistakeEntry {
  id: string;
  wrong: string;
  right: string;
  tip: string;
}

interface FluencyAnalyticsProps {
  xp: number;
  streak: number;
  fillersCaught: number;
  completedCount: number;
  scores: FluencyScores;
  mistakeVault: MistakeEntry[];
  voiceSpeed: number;
}

export default function FluencyAnalytics({
  xp,
  streak,
  fillersCaught,
  completedCount,
  scores,
  mistakeVault,
  voiceSpeed,
}: FluencyAnalyticsProps) {
  const axes = [
    { label: "Clarity", value: scores.clarity },
    { label: "Fluency", value: scores.fluency },
    { label: "Grammar", value: scores.grammar },
    { label: "Vocab", value: scores.vocab },
    { label: "Confidence", value: scores.confidence },
  ];

  const cx = 140;
  const cy = 140;
  const maxR = 95;

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / axes.length - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = axes
    .map((a, i) => {
      const p = getPoint(i, a.value);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Trophy className="h-4 w-4 text-amber-400" /> Total XP
          </div>
          <div className="text-2xl font-bold text-white mt-1">{xp}</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Flame className="h-4 w-4 text-orange-400" /> Day Streak
          </div>
          <div className="text-2xl font-bold text-white mt-1">{streak} Days</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Drills Completed
          </div>
          <div className="text-2xl font-bold text-white mt-1">{completedCount}</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldAlert className="h-4 w-4 text-rose-400" /> Fillers Caught
          </div>
          <div className="text-2xl font-bold text-white mt-1">{fillersCaught}</div>
        </div>
      </div>

      {/* Radar + Mistake Vault */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col items-center">
          <h3 className="font-bold text-white text-base self-start">
            5-Axis Fluency Radar
          </h3>
          <p className="text-xs text-slate-400 self-start mb-3">
            Updates live as you speak with Meera AI &amp; finish drills
          </p>

          <svg viewBox="0 0 280 280" className="w-full max-w-[270px] h-auto">
            {[25, 50, 75, 100].map((ring) => (
              <polygon
                key={ring}
                points={axes
                  .map((_, i) => {
                    const p = getPoint(i, ring);
                    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="1"
              />
            ))}
            {axes.map((a, i) => {
              const outer = getPoint(i, 100);
              const labelPt = getPoint(i, 122);
              return (
                <g key={a.label}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="rgba(148,163,184,0.2)"
                    strokeWidth="1"
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-300 text-[11px] font-medium"
                  >
                    {a.label} ({a.value})
                  </text>
                </g>
              );
            })}
            <polygon
              points={polygonPoints}
              fill="rgba(99,102,241,0.32)"
              stroke="#818cf8"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div>
            <h3 className="font-bold text-white text-base">Personal Mistake Vault</h3>
            <p className="text-xs text-slate-400">
              Every grammar trap caught during your session is saved here for 1-click audio replay.
            </p>
          </div>

          {mistakeVault.length === 0 ? (
            <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-6 text-center text-xs text-slate-400">
              No mistakes logged yet! Speak a sentence in the <strong>Live AI Coach</strong> tab (try one of the 1-tap test sentences) to see Red→Green fixes saved automatically here.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {mistakeVault.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 text-xs">
                    <div className="text-rose-300 line-through">{m.wrong}</div>
                    <div className="text-emerald-300 font-semibold text-sm">{m.right}</div>
                    <p className="text-slate-400">{m.tip}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(m.right, voiceSpeed)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 shrink-0"
                    title="Hear fixed sentence"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
