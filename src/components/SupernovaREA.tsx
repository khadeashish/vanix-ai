"use client";

import React, { useState } from "react";
import { SUPERNOVA_REA_BENCHMARK } from "@/data/curriculum";

export default function SupernovaREA() {
  const [filter, setFilter] = useState<"all" | "method" | "voice" | "monetization" | "upgrade">("all");

  const items =
    filter === "all"
      ? SUPERNOVA_REA_BENCHMARK
      : SUPERNOVA_REA_BENCHMARK.filter((i) => i.category === filter);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-500/15 via-slate-900 to-fuchsia-500/10 p-5">
        <h2 className="text-xl font-bold text-white">
          Supernova AI — Reverse Engineering Benchmark
        </h2>
        <p className="text-xs text-slate-300 mt-1">
          Grounded product breakdown of Supernova AI (L8 Cones Interactive, Bengaluru · 20M+ downloads · 4.7–4.8★ · 12 Indian languages · ~₹499/mo or ₹1,999/yr) and how VaniX AI upgrades each gap.
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {(
            [
              { id: "all", label: "All Dimensions" },
              { id: "method", label: "Core Method" },
              { id: "voice", label: "Voice & Rescue" },
              { id: "monetization", label: "Billing & Trust" },
              { id: "upgrade", label: "Analytics" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                filter === tab.id
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900/80 text-slate-300 border border-slate-700 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3"
          >
            <h3 className="font-bold text-white text-base">{item.dimension}</h3>
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 text-xs">
              <div className="text-slate-400 font-semibold uppercase text-[10px] mb-1">
                Supernova AI (Baseline)
              </div>
              <p className="text-slate-300 leading-relaxed">{item.supernova}</p>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs">
              <div className="text-emerald-300 font-semibold uppercase text-[10px] mb-1">
                VaniX AI (Next-Level Upgrade)
              </div>
              <p className="text-emerald-100 leading-relaxed">{item.vanixUpgrade}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
