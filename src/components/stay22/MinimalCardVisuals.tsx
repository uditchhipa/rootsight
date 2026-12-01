"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldAlert, Search, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

/**
 * Bespoke minimalist live-animated telemetry visual for Stacked Card 1
 * (Malware Analyzer Static + Dynamic Data Flow & OSINT Entity Graph).
 * Replaces stock template photos with crisp, authentic Swiss-editorial instrumentation.
 */
export function MalwareOsintLiveVisual() {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPulseIdx((p) => (p + 1) % 3);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const flows = [
    {
      label: "Static Audit",
      detail: "READ_SMS + Hidden DEX Loader",
      dest: "FLAGGED",
      tone: "text-[#ff8780] bg-[#e5534b]/15 border-[#e5534b]/30",
    },
    {
      label: "Dynamic Sandbox",
      detail: "Outbound POST → 185.220.xx.41",
      dest: "EXFIL TRACED",
      tone: "text-[#ffb200] bg-[#ffb200]/15 border-[#ffb200]/30",
    },
    {
      label: "OSINT Pipeline",
      detail: "1 Handle → 5 Linked Entities",
      dest: "DOSSIER READY",
      tone: "text-[#34d399] bg-[#10b981]/15 border-[#10b981]/30",
    },
  ];

  return (
    <div className="relative w-full h-[320px] sm:h-[345px] rounded-[22px] md:rounded-[26px] overflow-hidden shadow-2xl bg-[#181515] text-[#f2e4d8] border border-black/15 p-4 sm:p-5 flex flex-col justify-between">
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f2e4d8 1px, transparent 1px), linear-gradient(to bottom, #f2e4d8 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#ffb200]">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>ROOTSIGHT // LIVE INSPECTION</span>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70">
          STATIC + DYNAMIC
        </span>
      </div>

      {/* Center: Animated Signal Flow Rows */}
      <div className="relative z-10 my-auto space-y-2.5 py-3">
        {flows.map((flow, idx) => {
          const isCurrent = pulseIdx === idx;
          return (
            <motion.div
              key={flow.label}
              animate={{
                scale: isCurrent ? 1.015 : 1,
                borderColor: isCurrent ? "rgba(255,178,0,0.45)" : "rgba(255,255,255,0.08)",
              }}
              transition={{ duration: 0.35 }}
              className="p-3 sm:p-3.5 rounded-2xl bg-white/[0.03] border flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {idx < 2 ? (
                    <ShieldAlert className="w-3.5 h-3.5 text-[#ffb200] shrink-0" />
                  ) : (
                    <Search className="w-3.5 h-3.5 text-[#34d399] shrink-0" />
                  )}
                  <span className="text-xs font-bold text-white truncate">{flow.label}</span>
                </div>
                <div className="text-[11px] font-mono text-white/60 truncate mt-0.5">
                  {flow.detail}
                </div>
              </div>
              <span
                className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border shrink-0 ${flow.tone}`}
              >
                {flow.dest}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom compact readout */}
      <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/55">
        <span>Data Destination Map: Active</span>
        <span className="text-[#ffb200]">Zero Blindspots</span>
      </div>
    </div>
  );
}

/**
 * Bespoke minimalist live-animated visual for Stacked Card 2
 * (Custom LLM Workflow Automation & VAPT Defense).
 */
export function LlmVaptLiveVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const nodes = ["Your Problem", "Private LLM", "Auto-Execute", "Done in Secs"];

  return (
    <div className="relative w-full h-[320px] sm:h-[345px] rounded-[22px] md:rounded-[26px] overflow-hidden shadow-2xl bg-[#f2e4d8] text-[#262222] border border-white/15 p-4 sm:p-5 flex flex-col justify-between">
      {/* Subtle architectural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#262222 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-[#262222]/10">
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#262222]">
          <Sparkles className="w-3.5 h-3.5 text-[#262222]" />
          <span>LLM STUDIO + VAPT SHIELD</span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#ffb200] text-[#262222]">
          AUTOMATED &amp; HARDENED
        </span>
      </div>

      {/* Center: Live LLM Pipeline Strip */}
      <div className="relative z-10 space-y-4 my-auto py-3">
        <div className="p-4 rounded-2xl bg-[#faf4ec] border border-[#262222]/10 shadow-xs space-y-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#262222]/55">
            Live LLM Workflow Pipeline
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {nodes.map((label, idx) => {
              const active = step === idx;
              const passed = step > idx;
              return (
                <div
                  key={label}
                  className={`p-2.5 rounded-xl border text-center transition-all duration-300 ${
                    active
                      ? "bg-[#262222] text-[#ffb200] border-[#262222] shadow-md scale-[1.03]"
                      : passed
                      ? "bg-[#ffb200]/25 text-[#262222] border-[#ffb200]/50"
                      : "bg-white text-[#262222]/65 border-[#262222]/10"
                  }`}
                >
                  <div className="text-[9px] font-mono opacity-70">0{idx + 1}</div>
                  <div className="text-[11px] font-bold leading-tight mt-0.5">{label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* VAPT Posture Strip */}
        <div className="p-4 rounded-2xl bg-[#262222] text-[#f2e4d8] flex items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#10b981]/20 text-[#34d399] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">
                Manual + Automated VAPT Verified
              </div>
              <div className="text-[11px] font-mono text-white/60 truncate">
                Web • Android/iOS • API • Cloud Re-Tested
              </div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#ffb200] shrink-0" />
        </div>
      </div>

      {/* Bottom Readout */}
      <div className="relative z-10 pt-3 border-t border-[#262222]/10 flex items-center justify-between text-[11px] font-mono text-[#262222]/65">
        <span>Private On-Prem / Cloud Ready</span>
        <span className="font-bold text-[#262222]">OWASP • CERT-In</span>
      </div>
    </div>
  );
}
