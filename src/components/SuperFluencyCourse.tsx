"use client";

import React, { useState, useEffect } from "react";
import {
  Volume2,
  CheckCircle2,
  RotateCcw,
  Timer,
  Sparkles,
  CalendarClock,
  AudioLines,
} from "lucide-react";
import {
  NativeLang,
  TrackLevel,
  GRAMMAR_BLUEPRINTS,
  JUMBLE_DRILLS,
  STRESS_LAB_WORDS,
  SrsCard,
} from "@/data/curriculum";
import { speakText, analyzeSpokenSentence } from "@/lib/speechEngine";

interface SuperFluencyCourseProps {
  nativeLang: NativeLang;
  level: TrackLevel;
  voiceSpeed: number;
  srsCards: SrsCard[];
  onMasterSrs: (id: string) => void;
  onCompleteStep: (stepId: string, xp: number) => void;
}

const NEXT_STAGE: Record<number, number> = { 1: 2, 2: 4, 4: 7, 7: 14, 14: 30, 30: 30 };

export default function SuperFluencyCourse({
  nativeLang,
  level,
  voiceSpeed,
  srsCards,
  onMasterSrs,
  onCompleteStep,
}: SuperFluencyCourseProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Pick lesson matching selected track (fallback to first)
  const blueprint =
    GRAMMAR_BLUEPRINTS.find((b) => b.track === level) || GRAMMAR_BLUEPRINTS[0];
  const jumble =
    JUMBLE_DRILLS.find((j) => j.track === level) || JUMBLE_DRILLS[0];

  // Step 2 Jumble State
  const [pickedWords, setPickedWords] = useState<string[]>([]);
  const [jumbleStatus, setJumbleStatus] = useState<"idle" | "correct" | "wrong">("idle");

  // Step 3 Stress Lab State
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const [practicedWords, setPracticedWords] = useState<string[]>([]);

  // Step 4 Free Speaking Timer State
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [freeText, setFreeText] = useState("");
  const [freeFeedback, setFreeFeedback] = useState<string | null>(null);

  useEffect(() => {
    setPickedWords([]);
    setJumbleStatus("idle");
  }, [level]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const remainingWords = jumble.words.filter((w) => !pickedWords.includes(w));

  const checkJumble = () => {
    const attempt = pickedWords.join(" ").trim().toLowerCase();
    if (attempt === jumble.correctSentence.toLowerCase()) {
      setJumbleStatus("correct");
      speakText(jumble.correctSentence, voiceSpeed);
      onCompleteStep(`jumble-${jumble.id}`, 35);
    } else {
      setJumbleStatus("wrong");
    }
  };

  const evaluateFreeSpeak = () => {
    if (!freeText.trim()) return;
    setTimerRunning(false);
    const res = analyzeSpokenSentence(freeText, nativeLang);
    setFreeFeedback(
      `Clarity ${res.clarityScore}% · ${res.wordCount} words · Fillers caught: ${res.fillers.length}. ${res.explanation}`
    );
    onCompleteStep(`free-${level}`, 45);
  };

  const activeWord = STRESS_LAB_WORDS[activeWordIdx];

  return (
    <div className="space-y-5">
      {/* 5-Step Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { num: 1 as const, label: "1. Pattern Blueprint" },
          { num: 2 as const, label: "2. Word Jumble" },
          { num: 3 as const, label: "3. Stress Lab" },
          { num: 4 as const, label: "4. 60s Free Speak" },
          { num: 5 as const, label: "5. SRS Days 1–30" },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setStep(item.num)}
            className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition text-left ${
              step === item.num
                ? "bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/20"
                : "bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Step 1: Pattern Blueprint */}
      {step === 1 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold">
                Step 1 · Visual Grammar Rule (Zero Jargon)
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{blueprint.title}</h3>
            </div>
            <button
              type="button"
              onClick={() => {
                speakText(blueprint.listenSentence, voiceSpeed);
                onCompleteStep(`bp-${blueprint.id}`, 20);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
            >
              <Volume2 className="h-4 w-4" />
              Listen Natural Flow
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {blueprint.blocks.map((blk, i) => (
              <div
                key={i}
                className={`rounded-xl border px-4 py-3 ${blk.color}`}
              >
                <div className="text-[10px] uppercase tracking-wider opacity-80">
                  {blk.part}
                </div>
                <div className="text-base font-semibold mt-0.5">{blk.example}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-4 text-sm text-indigo-100">
            <strong className="text-indigo-300">Native Explanation: </strong>
            {blueprint.explanations[nativeLang]}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-4">
              <div className="text-xs font-semibold text-rose-300 mb-1">Common Trap</div>
              <p className="text-rose-100 line-through">{blueprint.commonMistake.wrong}</p>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4">
              <div className="text-xs font-semibold text-emerald-300 mb-1">Natural English</div>
              <p className="text-emerald-100 font-medium">{blueprint.commonMistake.right}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
            >
              Next: Word Jumble Drill →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Word-Tile Jumble */}
      {step === 2 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold">
              Step 2 · Rapid Translation &amp; Jumble Assembly
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Translate into natural English:
            </h3>
            <p className="mt-2 text-base text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5">
              &ldquo;{jumble.nativePrompt[nativeLang]}&rdquo;
            </p>
          </div>

          {/* Answer Dropzone */}
          <div className="min-h-[64px] rounded-xl bg-slate-950 border border-slate-700 p-3 flex flex-wrap gap-2 items-center">
            {pickedWords.length === 0 ? (
              <span className="text-xs text-slate-500">
                Tap word tiles below in the right order...
              </span>
            ) : (
              pickedWords.map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    setPickedWords((prev) => prev.filter((w) => w !== word));
                    setJumbleStatus("idle");
                  }}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
                >
                  {word}
                </button>
              ))
            )}
          </div>

          {/* Available Tiles */}
          <div className="flex flex-wrap gap-2">
            {remainingWords.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => {
                  setPickedWords((prev) => [...prev, word]);
                  setJumbleStatus("idle");
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-sm font-medium transition"
              >
                {word}
              </button>
            ))}
          </div>

          {jumbleStatus === "correct" && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-3.5 text-sm text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              <span>Spot on! +35 XP. Tip: {jumble.tip}</span>
            </div>
          )}
          {jumbleStatus === "wrong" && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-500/40 p-3.5 text-sm text-rose-200">
              Almost there! Hint: {jumble.tip}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setPickedWords([]);
                setJumbleStatus("idle");
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={checkJumble}
                disabled={pickedWords.length === 0}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold"
              >
                Check Answer
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm"
              >
                Next: Stress Lab →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Syllable Stress Lab (Fixes Supernova Pronunciation Gap) */}
      {step === 3 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider text-fuchsia-400 font-semibold">
                Step 3 · Syllable Stress &amp; Clarity Lab (VaniX Upgrade)
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                Master High-Impact Indian Accent Traps
              </h3>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30">
              {practicedWords.length}/{STRESS_LAB_WORDS.length} Practiced
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {STRESS_LAB_WORDS.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWordIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  i === activeWordIdx
                    ? "bg-fuchsia-600 text-white border-fuchsia-400"
                    : practicedWords.includes(w.id)
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                      : "bg-slate-800 text-slate-300 border-slate-700"
                }`}
              >
                {w.word}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 text-center space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {activeWord.syllables.map((syl, idx) => (
                <span
                  key={idx}
                  className={`px-4 py-2 rounded-xl text-xl sm:text-2xl font-bold tracking-wide ${
                    idx === activeWord.stressedIndex
                      ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white scale-110 shadow-lg shadow-fuchsia-500/30"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {syl}
                </span>
              ))}
            </div>
            <p className="text-sm text-indigo-300 font-mono">{activeWord.ipa}</p>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              {activeWord.indianTrap}
            </p>
            <p className="text-xs text-slate-400 italic">
              &ldquo;{activeWord.example}&rdquo;
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => speakText(activeWord.word, 0.8)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium"
              >
                <AudioLines className="h-4 w-4 text-fuchsia-400" />
                Slow Word (0.8x)
              </button>
              <button
                type="button"
                onClick={() => speakText(activeWord.example, voiceSpeed)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium"
              >
                <Volume2 className="h-4 w-4" />
                Hear Full Sentence
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!practicedWords.includes(activeWord.id)) {
                    setPracticedWords((p) => [...p, activeWord.id]);
                    onCompleteStep(`stress-${activeWord.id}`, 25);
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
              >
                <CheckCircle2 className="h-4 w-4" />
                Mark Clear (+25 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: 60-Second Free Speaking Challenge */}
      {step === 4 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Step 4 · 60-Second Fluency Sprint
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                Prompt: &ldquo;Describe one goal you want to achieve in the next 90 days.&rdquo;
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-lg text-amber-300">
                <Timer className="h-4 w-4" />
                00:{String(secondsLeft).padStart(2, "0")}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(60);
                  setTimerRunning((r) => !r);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium"
              >
                {timerRunning ? "Pause" : "Start 60s"}
              </button>
            </div>
          </div>

          <textarea
            rows={4}
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            placeholder="Speak aloud while typing your thoughts here (no script — we'll check fillers & grammar)..."
            className="w-full rounded-xl bg-slate-950 border border-slate-700 p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />

          {freeFeedback && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-4 text-sm text-emerald-100 flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{freeFeedback}</span>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={evaluateFreeSpeak}
              disabled={!freeText.trim()}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-sm font-semibold"
            >
              Score My Fluency (+45 XP)
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Spaced Repetition Queue (Days 1, 2, 4, 7, 14, 30) */}
      {step === 5 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold">
              Step 5 · Ebbinghaus Spaced Repetition (Days 1 · 2 · 4 · 7 · 14 · 30)
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              Permanent Memory Review Queue
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {srsCards.map((card) => (
              <div
                key={card.id}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                  card.mastered
                    ? "bg-emerald-500/10 border-emerald-500/35"
                    : "bg-slate-950/70 border-slate-800"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center gap-1">
                      <CalendarClock className="h-3 w-3" />
                      Day {card.dayStage} Review
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(card.example, voiceSpeed)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-200"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <h4 className="font-semibold text-white text-sm">{card.pattern}</h4>
                  <p className="text-xs text-slate-400">{card.hindiMeaning}</p>
                  <p className="text-xs text-emerald-300 italic">&ldquo;{card.example}&rdquo;</p>
                </div>

                <button
                  type="button"
                  onClick={() => onMasterSrs(card.id)}
                  className={`w-full py-2 rounded-lg text-xs font-semibold transition ${
                    card.mastered
                      ? "bg-emerald-600/30 text-emerald-200"
                      : "bg-indigo-600 hover:bg-indigo-500 text-white"
                  }`}
                >
                  {card.mastered
                    ? `Advanced to Day ${NEXT_STAGE[card.dayStage]} ✓`
                    : `Mark Mastered -> Move to Day ${NEXT_STAGE[card.dayStage]}`}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
