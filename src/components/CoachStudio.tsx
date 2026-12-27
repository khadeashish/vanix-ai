"use client";

import React, { useState, useRef } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  Send,
  LifeBuoy,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  X,
  Gauge,
} from "lucide-react";
import {
  NativeLang,
  TrackLevel,
  NATIVE_LANGUAGES,
  PANIC_RESCUE_PRESETS,
} from "@/data/curriculum";
import {
  AnalysisResult,
  speakText,
  generatePanicRescue,
} from "@/lib/speechEngine";
import { runCoachAnalysis } from "@/lib/coachClient";

export interface ChatTurn {
  id: string;
  sender: "ai" | "user";
  text: string;
  analysis?: AnalysisResult;
  engine?: string;
}

interface CoachStudioProps {
  nativeLang: NativeLang;
  level: TrackLevel;
  voiceSpeed: number;
  setVoiceSpeed: (v: number) => void;
  onSessionGain: (xp: number, analysis: AnalysisResult) => void;
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const QUICK_TEST_CHIPS = [
  "Myself Ashish and I didn't went to the client meeting today morning.",
  "Kindly revert back and do the needful so we can discuss about the plan.",
  "Umm actually one of my friend is having a small startup in Surat.",
  "While remote work saves time, I believe hybrid teams build stronger trust.",
];

export default function CoachStudio({
  nativeLang,
  level,
  voiceSpeed,
  setVoiceSpeed,
  onSessionGain,
}: CoachStudioProps) {
  const langMeta =
    NATIVE_LANGUAGES.find((l) => l.code === nativeLang) || NATIVE_LANGUAGES[0];

  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: "welcome-1",
      sender: "ai",
      text: `Hi! I'm Meera AI. ${langMeta.greeting} Try speaking or tapping a sample sentence below — I'll show exact Red→Green fixes and explain why in ${langMeta.label}.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [showPanic, setShowPanic] = useState(false);
  const [panicInput, setPanicInput] = useState("");
  const [panicResult, setPanicResult] = useState<{
    casual: string;
    office: string;
    confident: string;
  } | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
    };
    setTurns((prev) => [...prev, userTurn]);
    setInput("");
    setLoading(true);

    try {
      const data = await runCoachAnalysis(text, nativeLang, level);
      const analysis: AnalysisResult = {
        original: data.original,
        corrected: data.corrected,
        hasMistake: data.hasMistake,
        mistakeLabel: data.mistakeLabel,
        explanation: data.explanation,
        proUpgrade: data.proUpgrade,
        fillers: data.fillers || [],
        wordCount: data.wordCount || 0,
        clarityScore: data.clarityScore || 85,
        aiReply: data.aiReply || "Great job! Keep speaking.",
      };

      const aiTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        sender: "ai",
        text: analysis.aiReply,
        analysis,
        engine: data.engine,
      };
      setTurns((prev) => [...prev, aiTurn]);
      onSessionGain(analysis.hasMistake ? 20 : 30, analysis);
      speakText(analysis.aiReply, voiceSpeed);
    } catch {
      setTurns((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          text: "Network hiccup! Try sending that sentence again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleMic = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRec) {
      setMicNote(
        "Browser mic API unavailable here — type below or use Chrome/Edge for live voice."
      );
      return;
    }

    setMicNote(null);
    const recognition = new SpeechRec();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput(transcript);
        handleSend(transcript);
      }
    };
    recognition.onerror = () => {
      setListening(false);
      setMicNote("Mic permission denied or no speech detected. You can type directly.");
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Main Live Studio */}
      <div className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur overflow-hidden">
        {/* Coach Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div
                className={`h-11 w-11 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/30 ${
                  listening ? "ring-4 ring-rose-500/50 animate-pulse" : ""
                }`}
              >
                M
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-white">Meera AI Coach</h2>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {langMeta.label}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Real-time Indian-English diff, filler tracker &amp; native explanations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Voice Speed Selector */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-800/90 p-1 border border-slate-700/70">
              <Gauge className="h-3.5 w-3.5 text-slate-400 ml-1" />
              {[0.85, 1.0, 1.15].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setVoiceSpeed(spd)}
                  className={`px-2 py-0.5 text-xs rounded-md transition ${
                    voiceSpeed === spd
                      ? "bg-indigo-600 text-white font-medium"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            {/* Hinglish Panic Rescue Button */}
            <button
              type="button"
              onClick={() => setShowPanic(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-xs font-medium transition"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              Hinglish Rescue
            </button>
          </div>
        </div>

        {/* Conversation Feed */}
        <div className="flex-1 p-5 space-y-4 max-h-[470px] overflow-y-auto">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={`flex flex-col ${
                turn.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  turn.sender === "user"
                    ? "bg-indigo-600 text-white rounded-br-sm"
                    : "bg-slate-800/90 text-slate-100 border border-slate-700/70 rounded-bl-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p>{turn.text}</p>
                  {turn.sender === "ai" && (
                    <button
                      type="button"
                      onClick={() => speakText(turn.text, voiceSpeed)}
                      title="Listen"
                      className="shrink-0 p-1 rounded-md hover:bg-slate-700 text-indigo-300"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Live Diff & Native Coaching Card */}
                {turn.analysis && (
                  <div className="mt-3 pt-3 border-t border-slate-700/80 space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium ${
                          turn.analysis.hasMistake
                            ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                            : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        }`}
                      >
                        {turn.analysis.hasMistake ? (
                          <AlertTriangle className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        Clarity {turn.analysis.clarityScore}%
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-700">
                        {turn.analysis.wordCount} words
                      </span>
                      {turn.analysis.fillers.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          Fillers: {turn.analysis.fillers.join(", ")}
                        </span>
                      )}
                    </div>

                    {turn.analysis.hasMistake && (
                      <div className="rounded-xl bg-slate-950/70 p-2.5 border border-slate-700/70 space-y-1">
                        <div className="text-rose-300 line-through opacity-85">
                          {turn.analysis.original}
                        </div>
                        <div className="flex items-center justify-between gap-2 text-emerald-300 font-medium">
                          <span>{turn.analysis.corrected}</span>
                          <button
                            type="button"
                            onClick={() =>
                              speakText(turn.analysis!.corrected, voiceSpeed)
                            }
                            className="p-1 rounded hover:bg-slate-800 text-emerald-300"
                            title="Hear corrected sentence"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 p-2.5 text-indigo-100">
                      <span className="font-semibold text-indigo-300">
                        {langMeta.label} Tip:{" "}
                      </span>
                      {turn.analysis.explanation}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="text-xs text-indigo-300 animate-pulse">
              Meera AI is analyzing grammar, fillers &amp; tone...
            </div>
          )}
        </div>

        {/* Quick Practice Chips */}
        <div className="px-5 py-2.5 border-t border-slate-800/80 bg-slate-900/50">
          <p className="text-[11px] text-slate-400 mb-1.5">
            1-Tap Test Sentences (try spotting how Meera fixes Indian-English traps):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_TEST_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(chip)}
                className="text-left text-[11px] px-2.5 py-1 rounded-full bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-white border border-slate-700 transition truncate max-w-full"
              >
                &ldquo;{chip}&rdquo;
              </button>
            ))}
          </div>
        </div>

        {/* Voice + Text Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900">
          {micNote && (
            <p className="text-xs text-amber-300 mb-2">{micNote}</p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleMic}
              className={`shrink-0 h-11 w-11 rounded-xl flex items-center justify-center transition ${
                listening
                  ? "bg-rose-600 hover:bg-rose-500 text-white animate-pulse"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white"
              }`}
              title={listening ? "Stop recording" : "Speak in English"}
            >
              {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Speak with mic or type any English sentence..."
              className="flex-1 h-11 rounded-xl bg-slate-950 border border-slate-700 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="shrink-0 h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-sm font-medium flex items-center gap-1.5 transition"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Check</span>
            </button>
          </form>
        </div>
      </div>

      {/* Right Sidebar: Live Panic Rescue & Quick Tips */}
      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-slate-900/80 p-5">
          <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm mb-2">
            <LifeBuoy className="h-4 w-4" />
            Hinglish Panic Rescue
          </div>
          <p className="text-xs text-slate-300 mb-3">
            Bolte waqt dimaag blank ho gaya? Hindi/Hinglish likho — turant 3 natural English styles milenge.
          </p>
          <div className="space-y-2">
            {PANIC_RESCUE_PRESETS.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPanicInput(item.hinglish);
                  setPanicResult({
                    casual: item.casual,
                    office: item.office,
                    confident: item.confident,
                  });
                  setShowPanic(true);
                }}
                className="w-full text-left p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 transition"
              >
                &ldquo;{item.hinglish}&rdquo;
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm">
            <Sparkles className="h-4 w-4" />
            Why Meera AI Beats Miss Nova
          </div>
          <ul className="text-xs text-slate-300 space-y-2">
            <li className="flex gap-2">
              <span className="text-emerald-400">✓</span>
              Catches Indian-English traps (&ldquo;revert back&rdquo;, &ldquo;myself&rdquo;, &ldquo;didn&apos;t went&rdquo;) with Red→Green diff.
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-400">✓</span>
              Live filler-word detector (&ldquo;umm&rdquo;, &ldquo;actually&rdquo;, &ldquo;basically&rdquo;).
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-400">✓</span>
              Works offline out-of-the-box + plugs into Gemini 2.5 Flash if you add an API key.
            </li>
          </ul>
        </div>
      </div>

      {/* Panic Rescue Modal */}
      {showPanic && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-300 font-semibold">
                <LifeBuoy className="h-5 w-5" />
                Hinglish Panic Rescue
              </div>
              <button
                type="button"
                onClick={() => setShowPanic(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={panicInput}
                onChange={(e) => setPanicInput(e.target.value)}
                placeholder="e.g. Main kal meeting mein late ho jaunga..."
                className="flex-1 rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={() => {
                  if (!panicInput.trim()) return;
                  setPanicResult(generatePanicRescue(panicInput.trim()));
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
              >
                Rescue
              </button>
            </div>

            {panicResult && (
              <div className="space-y-2.5 pt-1">
                {(
                  [
                    { label: "Casual / Friendly", text: panicResult.casual, badge: "bg-sky-500/20 text-sky-300" },
                    { label: "Office Pro", text: panicResult.office, badge: "bg-indigo-500/20 text-indigo-300" },
                    { label: "Confident / Executive", text: panicResult.confident, badge: "bg-emerald-500/20 text-emerald-300" },
                  ] as const
                ).map((opt) => (
                  <div
                    key={opt.label}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${opt.badge}`}>
                        {opt.label}
                      </span>
                      <p className="text-sm text-slate-100 mt-1.5">{opt.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(opt.text, voiceSpeed)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200 transition"
                      title="Hear pronunciation"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
