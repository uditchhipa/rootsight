"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { RareFoxCard } from "./RareFoxCard";

interface ProductItem {
  id: string;
  name: string;
  category: string;
  shortTag: string;
  tagline: string;
  icon: string;
  desc: string;
  highlights: string[];
  metrics: string;
  primaryCta: string;
  secondaryCta: string;
  cardDetails: {
    title: string;
    ultraText: string;
    engineTag: string;
    cardNumber: string;
    cardHolder: string;
    validThru: string;
    engineSpecs: string;
    airgapBadge: string;
  };
}

const PRODUCTS: ProductItem[] = [
  {
    id: "malware-analyzer",
    name: "Malware Analyzer",
    category: "Flagship Product • App Data-Flow Lab",
    shortTag: "Static + Dynamic App Inspection",
    tagline: "Know exactly where every app sends your data",
    icon: "/stay22/images/icon_Map.svg",
    desc: "Upload any Android, iOS, or desktop application and uncover hidden data exfiltration before it costs you trust, IP, or compliance. Rootsight Malware Analyzer combines deep Static Analysis with live Dynamic Sandbox execution—tracing hidden endpoints, covert trackers, rogue SDKs, and suspicious payloads into a clear, boardroom-ready security verdict.",
    highlights: [
      "Static Analysis: Decompilation, permission audits, hardcoded keys, trackers & binary IOCs",
      "Dynamic Analysis: Isolated sandbox detonation, live traffic interception & runtime API hooking",
      "Data-Destination Mapping: Pinpoints exact destination IPs, domains, countries & leaked fields",
      "Ready to Ship & Comply: Executive risk verdicts built for enterprises, fintechs & forensic labs",
    ],
    metrics: "Full static + dynamic visibility into app behavior and outbound data flows—delivered in minutes, not days.",
    primaryCta: "Book Malware Analyzer Demo",
    secondaryCta: "Request Sample Report",
    cardDetails: {
      title: "Malware Lab",
      ultraText: "STATIC + DYNAMIC",
      engineTag: "APP DATA-FLOW ANALYZER",
      cardNumber: "4096  8820  1337  9042",
      cardHolder: "ROOTSIGHT // MALWARE LAB",
      validThru: "24/7",
      engineSpecs: "STATIC + DYNAMIC • LIVE",
      airgapBadge: "SANDBOXED",
    },
  },
  {
    id: "osint-pipeline",
    name: "OSINT Pipeline",
    category: "Investigation Suite • Entity Intelligence",
    shortTag: "Find Info on Anyone Faster",
    tagline: "Uncover verified intelligence on anyone for your investigation",
    icon: "/stay22/images/icon_Spark.svg",
    desc: "Turn a single username, email, phone number, domain, or alias into a complete investigative dossier. Our automated OSINT Pipeline sweeps open-source records, digital footprints, social networks, infrastructure trails, and exposure signals—correlating scattered leads into one clean, connected intelligence graph.",
    highlights: [
      "Identity Resolution: Pivot seamlessly across phone numbers, emails, handles & aliases",
      "Connected Entity Graphs: Map linked accounts, associates, domains & digital footprints",
      "Automated Enrichment: Multi-source sweeps run in parallel with zero manual tab-switching",
      "Investigation-Ready Exports: Clean, structured dossiers built for cyber teams & agencies",
    ],
    metrics: "Compresses days of manual open-source investigation into automated, connected target profiles in minutes.",
    primaryCta: "Request OSINT Pipeline Demo",
    secondaryCta: "Explore Investigative Scope",
    cardDetails: {
      title: "OSINT Core",
      ultraText: "INTEL // PIPELINE",
      engineTag: "TARGET & IDENTITY OSINT",
      cardNumber: "7420  9914  3108  6521",
      cardHolder: "ROOTSIGHT // OSINT OPS",
      validThru: "24/7",
      engineSpecs: "MULTI-SOURCE • GRAPH",
      airgapBadge: "INVESTIGATE",
    },
  },
  {
    id: "llm-automation",
    name: "LLM Automation",
    category: "Custom AI Engineering • Bespoke Agents",
    shortTag: "Bring Your Problem, We Automate",
    tagline: "Give us your problem. We automate it with LLMs.",
    icon: "/stay22/images/icon_Nova.svg",
    desc: "Stuck with repetitive analysis, messy documents, slow reporting, or manual operational bottlenecks? Bring us your toughest workflow problem and we engineer custom LLM pipelines and AI agents tailored to your exact tools—turning hours of manual work into fast, private, one-click execution.",
    highlights: [
      "Tailored to Your Bottleneck: From evidence triage and log summaries to custom business ops",
      "Private & Sovereign AI: Deploy with local or private-cloud LLMs so sensitive data never leaks",
      "Native Integration: Connects cleanly to your existing APIs, CRMs, databases & security stack",
      "Human-in-the-Loop Control: Auditable outputs designed to make your team dramatically faster",
    ],
    metrics: "Bespoke LLM automation built around your workflow—cutting repetitive manual effort and shipping fast ROI.",
    primaryCta: "Share Your Problem",
    secondaryCta: "Book Automation Call",
    cardDetails: {
      title: "LLM Studio",
      ultraText: "AGENTIC // AI",
      engineTag: "CUSTOM LLM AUTOMATION",
      cardNumber: "8842  5019  2048  7730",
      cardHolder: "ROOTSIGHT // AI ENGINE",
      validThru: "24/7",
      engineSpecs: "PRIVATE LLM • CUSTOM",
      airgapBadge: "AUTOMATED",
    },
  },
  {
    id: "vapt-services",
    name: "VAPT Services",
    category: "Offensive Security • Penetration Testing",
    shortTag: "Web, Mobile, API & Cloud Audits",
    tagline: "Vulnerability Assessment & Penetration Testing built for real attacks",
    icon: "/stay22/images/icon_Lift.svg",
    desc: "Automated checklists miss real attack paths. Our security researchers combine manual exploitation with automated depth across Web Apps, Mobile Apps (Android & iOS), APIs, Cloud, and Networks—exposing chained vulnerabilities and business-logic flaws before adversaries weaponize them.",
    highlights: [
      "Full-Stack Coverage: Web apps, Android/iOS mobile, REST/GraphQL APIs, Cloud & Networks",
      "Manual Exploiter Mindset: Business-logic flaws & chained attack paths beyond scanner noise",
      "Developer-Ready Reports: Clear PoCs, CVSS severity scoring & step-by-step remediation fixes",
      "Compliance & Re-Testing: Verification cycles aligned with OWASP, CERT-In, ISO 27001 & SOC 2",
    ],
    metrics: "Zero-fluff penetration test reports with rapid patch verification and compliance-ready certification.",
    primaryCta: "Schedule VAPT Scoping",
    secondaryCta: "Request Audit Checklist",
    cardDetails: {
      title: "VAPT Shield",
      ultraText: "OFFENSIVE // AUDIT",
      engineTag: "WEB • MOBILE • API • CLOUD",
      cardNumber: "9104  3372  6681  4490",
      cardHolder: "ROOTSIGHT // RED TEAM",
      validThru: "24/7",
      engineSpecs: "OWASP • MANUAL VAPT",
      airgapBadge: "CERTIFIED",
    },
  },
];

export function Stay22Products() {
  const [activeTab, setActiveTab] = useState(PRODUCTS[0]);

  return (
    <section id="products" className="pt-24 pb-14 md:pt-24 md:pb-16 bg-[#f2e4d8] border-b border-[#262222]/10 relative z-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#262222]/60">
            Four specialized capabilities. One unified security &amp; AI partner.
          </p>
          <h2
            className="font-heading text-3xl sm:text-5xl font-normal leading-[0.98] tracking-tight text-[#262222]"
            style={{ fontFamily: "'Exposure', Georgia, serif" }}
          >
            Built to expose, automate &amp; protect
          </h2>
        </div>

        {/* Compact 4-Column Product Switcher */}
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 mb-6">
          {PRODUCTS.map((prod) => {
            const isSelected = prod.id === activeTab.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setActiveTab(prod)}
                className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                  isSelected
                    ? "bg-[#ffb200] text-[#262222] border-black/20 shadow-md"
                    : "bg-[#FAF4EC] text-[#262222] border-[#262222]/10 hover:border-[#ffb200] hover:bg-white"
                }`}
              >
                <div className={`p-2 rounded-xl shrink-0 ${isSelected ? "bg-black/10" : "bg-[#f2e4d8]"}`}>
                  <Image src={prod.icon} alt={prod.name} width={20} height={20} className="w-5 h-5 object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base leading-tight truncate">{prod.name}</div>
                  <div className="text-[11px] font-medium opacity-75 truncate mt-0.5">
                    {prod.shortTag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Product Interactive Showcase Card */}
        <div className="rounded-[28px] bg-[#FAF4EC] border border-[#262222]/10 p-6 sm:p-8 lg:p-10 shadow-xl grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffb200]/20 text-[#262222] font-extrabold text-[11px] uppercase tracking-wider">
              <span>{activeTab.category}</span>
            </div>

            <h3
              className="font-heading text-2xl sm:text-4xl font-normal text-[#262222] tracking-tight leading-[1.06]"
              style={{ fontFamily: "'Exposure', Georgia, serif" }}
            >
              {activeTab.tagline}
            </h3>

            <p className="text-sm sm:text-base text-[#262222]/80 leading-relaxed font-medium">
              {activeTab.desc}
            </p>

            {/* Key Capabilities List */}
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {activeTab.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="p-2.5 rounded-xl bg-white/85 border border-[#262222]/10 flex items-start gap-2 text-xs font-medium text-[#262222]/90 leading-snug"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ffb200] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="px-3.5 py-2.5 rounded-xl bg-white border border-[#262222]/10 flex items-center gap-2.5 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-[#ffb200] shrink-0" />
              <p className="text-xs sm:text-sm font-bold text-[#262222]">
                {activeTab.metrics}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-3 items-center">
              <a
                href="#contact"
                className="stay22-btn-yellow inline-flex items-center gap-2 text-xs sm:text-sm shadow-md hover:scale-105 transition-all"
              >
                <span>{activeTab.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
              <a
                href="#live-lab"
                className="stay22-btn-primary inline-flex items-center gap-2 text-xs sm:text-sm py-2.5 px-5 shadow-md hover:scale-105 transition-all"
              >
                <span>Try Live Lab</span>
              </a>
            </div>
          </div>

          {/* Right Product Graphic Mockup - Dynamic Titanium Card */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <RareFoxCard
              key={activeTab.id}
              title={activeTab.cardDetails.title}
              ultraText={activeTab.cardDetails.ultraText}
              engineTag={activeTab.cardDetails.engineTag}
              cardNumber={activeTab.cardDetails.cardNumber}
              cardHolder={activeTab.cardDetails.cardHolder}
              validThru={activeTab.cardDetails.validThru}
              engineSpecs={activeTab.cardDetails.engineSpecs}
              airgapBadge={activeTab.cardDetails.airgapBadge}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
