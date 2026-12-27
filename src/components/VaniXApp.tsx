"use client";

import React, { useState, useEffect } from "react";
import {
  Mic,
  BookOpen,
  Drama,
  BarChart3,
  Layers,
  Flame,
  Trophy,
  Bell,
  BellOff,
  Globe,
  KeyRound,
  X,
} from "lucide-react";
import {
  NativeLang,
  TrackLevel,
  NATIVE_LANGUAGES,
  INITIAL_SRS_CARDS,
  SrsCard,
} from "@/data/curriculum";
import { AnalysisResult } from "@/lib/speechEngine";
import CoachStudio from "@/components/CoachStudio";
import SuperFluencyCourse from "@/components/SuperFluencyCourse";
import RoleplayArena from "@/components/RoleplayArena";
import FluencyAnalytics, {
  FluencyScores,
  MistakeEntry,
} from "@/components/FluencyAnalytics";
import SupernovaREA from "@/components/SupernovaREA";

type ActiveTab = "coach" | "course" | "roleplay" | "analytics" | "rea";

export default function VaniXApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("coach");
  const [nativeLang, setNativeLang] = useState<NativeLang>("hi");
  const [level, setLevel] = useState<TrackLevel>("pro");
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0);
  const [gentleReminder, setGentleReminder] = useState<boolean>(true);
  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);
  const [apiKeyDraft, setApiKeyDraft] = useState<string>("");
  const [hasSavedKey, setHasSavedKey] = useState<boolean>(false);

  const [xp, setXp] = useState<number>(120);
  const [streak] = useState<number>(1);
  const [fillersCaught, setFillersCaught] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [srsCards, setSrsCards] = useState<SrsCard[]>(INITIAL_SRS_CARDS);
  const [mistakeVault, setMistakeVault] = useState<MistakeEntry[]>([]);
  const [scores, setScores] = useState<FluencyScores>({
    clarity: 74,
    fluency: 70,
    grammar: 72,
    vocab: 68,
    confidence: 75,
  });

  // Load persisted XP/vault and optional local Gemini API key safely
  useEffect(() => {
    try {
      const savedKey = localStorage.getItem("vanix_gemini_api_key") || "";
      if (savedKey) {
        setApiKeyDraft(savedKey);
        setHasSavedKey(true);
      }
      const raw = localStorage.getItem("vanix_ai_state_v1");
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.xp === "number") setXp(saved.xp);
      if (typeof saved.fillersCaught === "number") setFillersCaught(saved.fillersCaught);
      if (Array.isArray(saved.completedSteps)) setCompletedSteps(saved.completedSteps);
      if (Array.isArray(saved.mistakeVault)) setMistakeVault(saved.mistakeVault);
      if (saved.scores) setScores(saved.scores);
      if (saved.nativeLang) setNativeLang(saved.nativeLang);
      if (saved.level) setLevel(saved.level);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "vanix_ai_state_v1",
        JSON.stringify({
          xp,
          fillersCaught,
          completedSteps,
          mistakeVault,
          scores,
          nativeLang,
          level,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [xp, fillersCaught, completedSteps, mistakeVault, scores, nativeLang, level]);

  const handleSessionGain = (earnedXp: number, analysis: AnalysisResult) => {
    setXp((prev) => prev + earnedXp);
    if (analysis.fillers.length > 0) {
      setFillersCaught((prev) => prev + analysis.fillers.length);
    }
    if (analysis.hasMistake) {
      setMistakeVault((prev) => [
        {
          id: `mv-${Date.now()}`,
          wrong: analysis.original,
          right: analysis.corrected,
          tip: analysis.explanation,
        },
        ...prev.slice(0, 19),
      ]);
    }
    setScores((prev) => ({
      clarity: Math.min(99, Math.round((prev.clarity * 3 + analysis.clarityScore) / 4)),
      fluency: Math.min(99, prev.fluency + (analysis.fillers.length === 0 ? 2 : 1)),
      grammar: Math.min(99, prev.grammar + (analysis.hasMistake ? 1 : 3)),
      vocab: Math.min(99, prev.vocab + (analysis.wordCount >= 10 ? 2 : 1)),
      confidence: Math.min(99, prev.confidence + 2),
    }));
  };

  const handleCompleteStep = (stepId: string, earnedXp: number) => {
    setXp((prev) => prev + earnedXp);
    setCompletedSteps((prev) => (prev.includes(stepId) ? prev : [...prev, stepId]));
    setScores((prev) => ({
      ...prev,
      clarity: Math.min(99, prev.clarity + 2),
      grammar: Math.min(99, prev.grammar + 2),
      confidence: Math.min(99, prev.confidence + 2),
    }));
  };

  const handleMasterSrs = (id: string) => {
    setSrsCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, mastered: true } : c))
    );
    handleCompleteStep(`srs-${id}`, 30);
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: "coach", label: "Live AI Coach", icon: <Mic className="h-4 w-4" /> },
    { id: "course", label: "SuperFluency 2.0", icon: <BookOpen className="h-4 w-4" /> },
    { id: "roleplay", label: "Roleplay Arena", icon: <Drama className="h-4 w-4" /> },
    { id: "analytics", label: "Fluency Radar", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "rea", label: "Supernova REA", icon: <Layers className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center font-black text-white shadow-lg shadow-indigo-500/30">
              V
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-white tracking-tight text-base sm:text-lg">
                  VaniX AI
                </h1>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Next-Gen Spoken English
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                SuperFluency 2.0 · Hinglish Panic Rescue · Syllable Stress Lab
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Native Language Selector */}
            <div className="flex items-center gap-1.5 rounded-xl bg-slate-900 border border-slate-800 px-2.5 py-1.5">
              <Globe className="h-3.5 w-3.5 text-indigo-400" />
              <select
                aria-label="Native explanation language"
                value={nativeLang}
                onChange={(e) => setNativeLang(e.target.value as NativeLang)}
                className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
              >
                {NATIVE_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Track Level Selector */}
            <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 p-0.5">
              {(
                [
                  { id: "beginner", label: "Beginner" },
                  { id: "pro", label: "Office Pro" },
                  { id: "ielts", label: "IELTS 8+" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLevel(t.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    level === t.id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* XP & Streak Pill */}
            <div className="hidden md:flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs">
              <span className="flex items-center gap-1 text-amber-300 font-semibold">
                <Trophy className="h-3.5 w-3.5" /> {xp} XP
              </span>
              <span className="flex items-center gap-1 text-orange-400 font-semibold">
                <Flame className="h-3.5 w-3.5" /> {streak}d
              </span>
            </div>

            {/* Gentle Reminder Toggle (Anti-Spam Trust Feature) */}
            <button
              type="button"
              onClick={() => setGentleReminder((v) => !v)}
              title={
                gentleReminder
                  ? "Gentle 1x daily reminder ON (zero spam)"
                  : "Reminders muted"
              }
              className={`p-2 rounded-xl border transition ${
                gentleReminder
                  ? "bg-slate-900 border-slate-800 text-emerald-400"
                  : "bg-slate-900 border-slate-800 text-slate-500"
              }`}
            >
              {gentleReminder ? (
                <Bell className="h-4 w-4" />
              ) : (
                <BellOff className="h-4 w-4" />
              )}
            </button>

            {/* In-App Gemini API Key Settings */}
            <button
              type="button"
              onClick={() => setShowKeyModal(true)}
              title={hasSavedKey ? "Gemini 2.5 Flash Key Active" : "Add Gemini API Key"}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition ${
                hasSavedKey
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-500/50"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {hasSavedKey ? "AI Live" : "API Key"}
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "bg-slate-900/60 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800/80"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === "coach" && (
          <CoachStudio
            nativeLang={nativeLang}
            level={level}
            voiceSpeed={voiceSpeed}
            setVoiceSpeed={setVoiceSpeed}
            onSessionGain={handleSessionGain}
          />
        )}
        {activeTab === "course" && (
          <SuperFluencyCourse
            nativeLang={nativeLang}
            level={level}
            voiceSpeed={voiceSpeed}
            srsCards={srsCards}
            onMasterSrs={handleMasterSrs}
            onCompleteStep={handleCompleteStep}
          />
        )}
        {activeTab === "roleplay" && (
          <RoleplayArena
            nativeLang={nativeLang}
            voiceSpeed={voiceSpeed}
            onSessionGain={handleSessionGain}
          />
        )}
        {activeTab === "analytics" && (
          <FluencyAnalytics
            xp={xp}
            streak={streak}
            fillersCaught={fillersCaught}
            completedCount={completedSteps.length}
            scores={scores}
            mistakeVault={mistakeVault}
            voiceSpeed={voiceSpeed}
          />
        )}
        {activeTab === "rea" && <SupernovaREA />}
      </main>

      {/* In-App Gemini API Key Modal (Stored locally on device only) */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold">
                <KeyRound className="h-5 w-5" />
                Gemini API Key (Device-Only)
              </div>
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Paste your Gemini API key here to unlock live <strong>Gemini 2.5 Flash</strong> bilingual coaching inside the app or Android APK. Your key stays strictly on this device (never committed to GitHub).
            </p>
            <input
              type="password"
              value={apiKeyDraft}
              onChange={(e) => setApiKeyDraft(e.target.value)}
              placeholder="AIza..."
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem("vanix_gemini_api_key");
                  } catch {
                    // ignore
                  }
                  setApiKeyDraft("");
                  setHasSavedKey(false);
                  setShowKeyModal(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
              >
                Clear Key (Offline Mode)
              </button>
              <button
                type="button"
                onClick={() => {
                  const cleaned = apiKeyDraft.trim();
                  try {
                    if (cleaned) {
                      localStorage.setItem("vanix_gemini_api_key", cleaned);
                    } else {
                      localStorage.removeItem("vanix_gemini_api_key");
                    }
                  } catch {
                    // ignore
                  }
                  setHasSavedKey(Boolean(cleaned));
                  setShowKeyModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                Save on Device
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
