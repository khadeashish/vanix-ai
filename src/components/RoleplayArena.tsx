"use client";

import React, { useState } from "react";
import { Volume2, Send, Sparkles, ArrowLeft, CheckCircle2 } from "lucide-react";
import { ROLEPLAY_SCENARIOS, RoleplayScenario, NativeLang } from "@/data/curriculum";
import { analyzeSpokenSentence, speakText, AnalysisResult } from "@/lib/speechEngine";

interface RoleplayArenaProps {
  nativeLang: NativeLang;
  voiceSpeed: number;
  onSessionGain: (xp: number, analysis: AnalysisResult) => void;
}

export default function RoleplayArena({
  nativeLang,
  voiceSpeed,
  onSessionGain,
}: RoleplayArenaProps) {
  const [selected, setSelected] = useState<RoleplayScenario | null>(null);
  const [turnIdx, setTurnIdx] = useState(0);
  const [reply, setReply] = useState("");
  const [history, setHistory] = useState<
    { prompt: string; userReply: string; analysis: AnalysisResult }[]
  >([]);

  const startScenario = (sc: RoleplayScenario) => {
    setSelected(sc);
    setTurnIdx(0);
    setReply("");
    setHistory([]);
    speakText(sc.turns[0].aiPrompt, voiceSpeed);
  };

  const submitTurn = (textOverride?: string) => {
    if (!selected) return;
    const text = (textOverride ?? reply).trim();
    if (!text) return;

    const current = selected.turns[turnIdx];
    const analysis = analyzeSpokenSentence(text, nativeLang);
    setHistory((prev) => [...prev, { prompt: current.aiPrompt, userReply: text, analysis }]);
    onSessionGain(35, analysis);
    setReply("");

    const nextIdx = turnIdx + 1;
    if (nextIdx < selected.turns.length) {
      setTurnIdx(nextIdx);
      speakText(selected.turns[nextIdx].aiPrompt, voiceSpeed);
    } else {
      setTurnIdx(selected.turns.length);
    }
  };

  if (!selected) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white">Pro Roleplay Arena</h2>
            <p className="text-xs text-slate-400">
              Beginner to IELTS &amp; Executive Sales scenarios — fixes Supernova&apos;s repetitive beginner ceiling.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROLEPLAY_SCENARIOS.map((sc) => (
            <div
              key={sc.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-indigo-500/50 p-5 flex flex-col justify-between gap-4 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                    {sc.category}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                    {sc.badge}
                  </span>
                </div>
                <h3 className="font-bold text-white text-base">{sc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{sc.context}</p>
              </div>

              <button
                type="button"
                onClick={() => startScenario(sc)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
              >
                Start {sc.turns.length}-Turn Simulation
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const isFinished = turnIdx >= selected.turns.length;
  const activeTurn = !isFinished ? selected.turns[turnIdx] : null;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h3 className="font-bold text-white text-lg">{selected.title}</h3>
            <p className="text-xs text-slate-400">
              Speaking with: {selected.counterpartRole}
            </p>
          </div>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-medium">
          Turn {Math.min(turnIdx + 1, selected.turns.length)} / {selected.turns.length}
        </span>
      </div>

      {/* Completed Turns */}
      {history.length > 0 && (
        <div className="space-y-3">
          {history.map((h, i) => (
            <div
              key={i}
              className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2 text-xs"
            >
              <p className="text-slate-400">
                <strong className="text-indigo-300">Counterpart:</strong> {h.prompt}
              </p>
              <p className="text-white">
                <strong className="text-emerald-300">You:</strong> {h.userReply}
              </p>
              <div className="text-indigo-200 bg-indigo-500/10 border border-indigo-500/25 rounded-lg p-2.5">
                Clarity {h.analysis.clarityScore}% · {h.analysis.explanation}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Active Turn */}
      {activeTurn ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-indigo-500/10 border border-indigo-500/30 p-4 flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold text-indigo-300 uppercase">
                {selected.counterpartRole} says:
              </div>
              <p className="text-base text-white mt-1">&ldquo;{activeTurn.aiPrompt}&rdquo;</p>
              <p className="text-xs text-amber-300 mt-2">
                Pro Hint: {activeTurn.hint}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakText(activeTurn.aiPrompt, voiceSpeed)}
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shrink-0"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitTurn();
              }}
              placeholder="Type your response..."
              className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="button"
              onClick={() => submitTurn()}
              disabled={!reply.trim()}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-sm font-semibold flex items-center justify-center gap-1.5"
            >
              <Send className="h-4 w-4" /> Reply
            </button>
          </div>

          <button
            type="button"
            onClick={() => submitTurn(activeTurn.sampleProReply)}
            className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Try Sample Executive Answer: &ldquo;{activeTurn.sampleProReply.slice(0, 75)}...&rdquo;
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/40 p-5 text-center space-y-3">
          <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
          <h4 className="text-lg font-bold text-white">Roleplay Complete!</h4>
          <p className="text-sm text-emerald-100">
            Average Clarity:{" "}
            {Math.round(
              history.reduce((acc, h) => acc + h.analysis.clarityScore, 0) /
                Math.max(1, history.length)
            )}
            % — Every turn has been logged to your Fluency Radar.
          </p>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
          >
            Choose Next Scenario
          </button>
        </div>
      )}
    </div>
  );
}
