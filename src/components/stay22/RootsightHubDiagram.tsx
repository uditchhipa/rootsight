"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RootsightLogo } from "@/components/RootsightLogo";
import {
  FileCode2,
  Radio,
  Globe,
  Search,
  Sparkles,
  FileCheck2,
  ShieldAlert,
  Lock,
} from "lucide-react";

interface CapabilitySpoke {
  id: string;
  label: string;
  note: string;
  y: number; // SVG y coord out of 460
  xOffset: number; // subtle curved arc x-offset for organic Stay22 fan feel
  icon: React.ComponentType<{ className?: string }>;
}

const SPOKES: CapabilitySpoke[] = [
  {
    id: "static",
    label: "Static Analysis",
    note: "Decompiles APKs, IPAs & binaries for hidden permissions & secrets",
    y: 52,
    xOffset: 0,
    icon: FileCode2,
  },
  {
    id: "dynamic",
    label: "Dynamic Sandbox",
    note: "Detonates apps live to intercept outbound traffic & API hooks",
    y: 104,
    xOffset: 34,
    icon: Radio,
  },
  {
    id: "dataflow",
    label: "Data-Flow Map",
    note: "Pinpoints exact servers, rogue SDKs & countries receiving data",
    y: 156,
    xOffset: 54,
    icon: Globe,
  },
  {
    id: "osint",
    label: "OSINT Pipeline",
    note: "Correlates handles, phones, emails & domains into target dossiers",
    y: 208,
    xOffset: 62,
    icon: Search,
  },
  {
    id: "llm",
    label: "LLM Agents",
    note: "Turns your manual operational bottlenecks into private AI workflows",
    y: 260,
    xOffset: 60,
    icon: Sparkles,
  },
  {
    id: "reports",
    label: "Auto Reporting",
    note: "Outputs executive risk verdicts & investigation-ready PDF briefs",
    y: 312,
    xOffset: 44,
    icon: FileCheck2,
  },
  {
    id: "vapt",
    label: "Manual VAPT",
    note: "Uncovers chained web, mobile & API exploits beyond scanner noise",
    y: 364,
    xOffset: 22,
    icon: ShieldAlert,
  },
  {
    id: "hardening",
    label: "Cloud Hardening",
    note: "Remediation verification & OWASP / CERT-In compliance sign-off",
    y: 416,
    xOffset: -4,
    icon: Lock,
  },
];

const INPUT_PILLS = [
  { label: "Mobile & Web Apps", bg: "#b6adfd" },
  { label: "Investigation Leads", bg: "#f5f3ff" },
  { label: "Manual Workflows", bg: "#b6adfd" },
];

export function RootsightHubDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeSpoke = SPOKES[currentIdx];

  useEffect(() => {
    if (hoveredIndex !== null) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOKES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [hoveredIndex]);

  // SVG coordinate constants (viewBox 0 0 1000 468)
  const HUB_X = 500;
  const HUB_Y = 234;
  const LEFT_EXIT_X = 358;
  const RIGHT_BASE_X = 682;

  return (
    <div className="max-w-5xl mx-auto relative rounded-[28px] md:rounded-[34px] overflow-hidden shadow-2xl bg-[#ebdcc4] border border-[#262222]/10 select-none">
      {/* Subtle warm radial ambient glow behind center hub */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,178,0,0.16) 0%, rgba(235,220,196,0) 56%)",
        }}
      />

      {/* Desktop / Tablet Interactive Hub-and-Spoke Canvas */}
      <div className="hidden md:block relative w-full aspect-[1000/468]">
        {/* Animated Connecting SVG Curves & Travelling Energy Dots */}
        <svg
          viewBox="0 0 1000 468"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left incoming beam from Your Ecosystem -> Center Rootsight Hub */}
          <path
            d={`M ${LEFT_EXIT_X} ${HUB_Y} L ${HUB_X - 58} ${HUB_Y}`}
            stroke="#c9b498"
            strokeWidth="2"
          />
          <motion.circle
            r="4"
            fill="#ffb200"
            initial={{ cx: LEFT_EXIT_X, cy: HUB_Y, opacity: 0 }}
            animate={{
              cx: [LEFT_EXIT_X, HUB_X - 60],
              cy: HUB_Y,
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Fanning Bezier curves from Center Hub -> Each Rootsight Capability Pill */}
          {SPOKES.map((spoke, idx) => {
            const endX = RIGHT_BASE_X + spoke.xOffset;
            const d = `M ${HUB_X + 54} ${HUB_Y} C ${HUB_X + 130} ${HUB_Y}, ${endX - 95} ${spoke.y}, ${endX} ${spoke.y}`;
            const isHighlighted = idx === currentIdx;

            return (
              <g key={spoke.id}>
                <path
                  d={d}
                  stroke={isHighlighted ? "#ffb200" : "#cbb79c"}
                  strokeWidth={isHighlighted ? 2.6 : 1.5}
                  strokeOpacity={isHighlighted ? 1 : 0.85}
                  style={{ transition: "stroke 0.3s ease, stroke-width 0.3s ease" }}
                />

                {/* Animated pulse orb gliding along the active Bezier curve */}
                {isHighlighted && (
                  <circle r="4.5" fill="#262222" stroke="#ffb200" strokeWidth="2">
                    <animateMotion dur="1.4s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* LEFT CLUSTER: Editorial "Your Stack" Floating Cards (matching original aesthetic) */}
        <div
          className="absolute left-[4.2%] top-[10%] w-[33%] h-[80%] pointer-events-none"
          aria-hidden="true"
        >
          {/* Back-top Analytics Card: Real Rootsight Telemetry Sparkline */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-0 w-[64%] rounded-2xl bg-[#fdfbf7] border-[1.5px] border-[#262222]/75 p-3.5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="text-[11px] font-bold text-[#262222] leading-tight">
                  Threats &amp; Workflows
                </div>
                <div className="text-[8px] text-[#262222]/50 font-medium">
                  Real-time inspection telemetry
                </div>
              </div>
              <div className="text-[8px] font-mono text-[#262222]/55 text-right leading-tight">
                <div>• Static</div>
                <div>• Dynamic</div>
              </div>
            </div>

            {/* Minimal animated sparkline */}
            <svg viewBox="0 0 180 54" className="w-full h-11 overflow-visible">
              <motion.path
                d="M 4 42 Q 28 36, 44 26 T 88 28 T 132 14 T 176 18"
                stroke="#786ddc"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
              <path
                d="M 4 46 Q 32 42, 54 36 T 104 34 T 144 26 T 176 28"
                stroke="#262222"
                strokeOpacity="0.25"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                fill="none"
              />
              <circle cx="132" cy="14" r="3" fill="#ffb200" stroke="#262222" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Mid-left Metric Callout Card */}
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute left-0 top-[24%] w-[52%] rounded-xl bg-[#fdfbf7] border-[1.5px] border-[#262222]/75 px-3 py-2.5 shadow-md z-10"
          >
            <div className="text-[8px] uppercase tracking-wider font-bold text-[#262222]/55">
              Time Saved via AI
            </div>
            <div className="text-base font-extrabold text-[#262222] tracking-tight leading-tight mt-0.5">
              10x Faster
            </div>
            <div className="mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#b6adfd]/45 text-[8px] font-bold text-[#262222]">
              <span>0 Blindspots</span>
              <span>↗</span>
            </div>
          </motion.div>

          {/* Floating "Your systems" pill badge */}
          <div className="absolute right-[10%] top-[44%] z-20 px-3.5 py-1.5 rounded-xl bg-[#fdfbf7] border-[1.5px] border-[#262222] shadow-md">
            <span
              className="font-heading text-sm text-[#262222]"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Your stack
            </span>
          </div>

          {/* Bottom Browser/Workspace Card with Lavender Input Pills */}
          <div className="absolute left-[2%] bottom-[2%] w-[86%] rounded-2xl bg-[#fdfbf7] border-[1.5px] border-[#262222]/80 overflow-hidden shadow-md">
            {/* Minimal browser top bar */}
            <div className="px-3 py-1.5 border-b border-[#262222]/15 flex items-center gap-1.5 bg-[#f7efe3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#262222]/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#262222]/30" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#262222]/30" />
              <span className="ml-2 text-[8px] font-mono text-[#262222]/55">
                workspace.yourcompany.in
              </span>
            </div>

            <div className="p-3.5 grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-6 space-y-2">
                <div
                  className="font-heading text-lg leading-[1.05] text-[#262222]"
                  style={{ fontFamily: "'Exposure', Georgia, serif" }}
                >
                  Your apps &amp; ops
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {INPUT_PILLS.map((pill, i) => (
                    <span
                      key={i}
                      style={{ backgroundColor: pill.bg }}
                      className="inline-flex items-center px-2 py-0.5 rounded-full border border-[#262222] text-[8.5px] font-bold text-[#262222] shadow-2xs"
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Authentic candid workspace photograph */}
              <div className="col-span-6 h-20 rounded-xl overflow-hidden relative border border-[#262222]/15">
                <Image
                  src="/images/tech-investigator-osint.jpg"
                  alt="Security engineer inspecting mobile app and laptop"
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CENTER HUB: Iconic Pulsing Golden Orb with Real Rootsight Logo */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          style={{ left: "50%", top: "50%" }}
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.24, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-28 h-28 rounded-full bg-[#ffb200]/35 pointer-events-none"
            />
            <div className="w-[104px] h-[104px] rounded-full bg-[#ffb200] shadow-[0_12px_36px_rgba(255,178,0,0.45)] border-2 border-[#262222]/10 flex flex-col items-center justify-center gap-1">
              <RootsightLogo size={38} color="#262222" accentColor="#00A86B" />
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#262222]">
                Rootsight
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT FAN: Interactive Floating Rootsight Capability Pills */}
        {SPOKES.map((spoke, idx) => {
          const Icon = spoke.icon;
          const isHighlighted = idx === currentIdx;
          const leftPct = ((RIGHT_BASE_X + spoke.xOffset) / 1000) * 100;
          const topPct = (spoke.y / 468) * 100;

          return (
            <button
              key={spoke.id}
              type="button"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveIndex(idx)}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
              }}
              className={`absolute -translate-y-1/2 z-20 flex items-center gap-2 px-3.5 py-2 rounded-full border transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isHighlighted
                  ? "bg-[#262222] text-[#f2e4d8] border-[#262222] shadow-lg scale-105"
                  : "bg-[#fdfbf7] text-[#262222] border-[#262222]/15 hover:border-[#ffb200] shadow-sm"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  isHighlighted
                    ? "bg-[#ffb200] text-[#262222]"
                    : "bg-[#f2e4d8] text-[#262222]"
                }`}
              >
                <Icon className="w-3 h-3" />
              </span>
              <span className="text-xs font-bold tracking-tight">{spoke.label}</span>
            </button>
          );
        })}

        {/* Bottom Interactive Status Readout Bar */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#fdfbf7]/90 backdrop-blur-md border border-[#262222]/15 shadow-xs flex items-center gap-2.5 max-w-[90%]">
          <span className="w-2 h-2 rounded-full bg-[#ffb200] shrink-0 animate-pulse" />
          <span className="text-[11px] font-bold text-[#262222] whitespace-nowrap">
            {activeSpoke.label}:
          </span>
          <span className="text-[11px] text-[#262222]/75 font-medium truncate">
            {activeSpoke.note}
          </span>
        </div>
      </div>

      {/* Mobile Clean Vertical View */}
      <div className="md:hidden p-5 space-y-5">
        <div className="flex items-center justify-center gap-3">
          <div className="w-16 h-16 rounded-full bg-[#ffb200] flex items-center justify-center shadow-lg">
            <RootsightLogo size={30} color="#262222" accentColor="#00A86B" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#262222]/60">
              One Unified Hub
            </div>
            <div
              className="font-heading text-2xl text-[#262222]"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              Rootsight Core
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SPOKES.map((spoke, idx) => {
            const Icon = spoke.icon;
            const active = idx === currentIdx;
            return (
              <button
                key={spoke.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`p-3 rounded-2xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? "bg-[#262222] text-[#f2e4d8] border-[#262222]"
                    : "bg-[#fdfbf7] text-[#262222] border-[#262222]/10"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#ffb200]" : "text-[#262222]"}`} />
                <span className="text-xs font-bold leading-tight">{spoke.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-3 rounded-xl bg-[#fdfbf7] border border-[#262222]/10 text-xs text-[#262222]/80 font-medium">
          <strong className="text-[#262222]">{activeSpoke.label}:</strong> {activeSpoke.note}
        </div>
      </div>
    </div>
  );
}
