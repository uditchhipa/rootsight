"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { RiveAnimation } from "./RiveAnimation";
import { Fit, Alignment } from "@rive-app/react-canvas";

const ROOTSIGHT_FAQS = [
  {
    q: "What does Rootsight Cyber Technologies do?",
    a: "Rootsight Cyber Technologies is a Startup India (DPIIT) recognized cybersecurity and applied AI company. We deliver four core offerings: our Static + Dynamic App Malware Analyzer, an automated OSINT Investigation Pipeline, bespoke LLM Workflow Automation tailored to your business problems, and full-spectrum VAPT services.",
  },
  {
    q: "How does your Malware Analyzer identify where an app sends data?",
    a: "Our Malware Analyzer inspects applications across two complementary layers. Static Analysis decompiles the app to audit permissions, hardcoded keys, embedded trackers, and suspicious endpoints. Dynamic Analysis executes the app inside an isolated sandbox, intercepting live network traffic and runtime API calls to reveal exact outbound servers, hidden data exfiltration, and covert behavior.",
  },
  {
    q: "Who is the Malware Analyzer designed for?",
    a: "It is built for enterprises vetting internal or third-party vendor apps, fintech and SaaS security teams verifying data privacy compliance, and cybercrime or SOC analysts dissecting suspicious APKs and binaries—delivering executive-ready risk verdicts and technical evidence in minutes.",
  },
  {
    q: "What can Rootsight's OSINT Pipeline find for my investigation?",
    a: "Our OSINT Pipeline takes starting identifiers such as a username, email, phone number, domain, or alias and automates multi-source open-source collection. It correlates social footprints, linked accounts, infrastructure records, and public exposure signals into a unified, investigation-ready target dossier.",
  },
  {
    q: "How does your custom LLM Automation service work?",
    a: "You bring us the manual, repetitive, or data-heavy problem slowing your team down—whether it is report generation, document/evidence triage, alert summarization, or internal operations. We architect, integrate, and deploy custom LLM pipelines and AI agents tailored to your exact workflow so your team works effortlessly.",
  },
  {
    q: "What is included in Rootsight's VAPT services?",
    a: "We perform manual and automated Vulnerability Assessment & Penetration Testing (VAPT) across Web Applications, Android & iOS Mobile Apps, APIs, Cloud Infrastructure, and Networks. Every engagement includes verified proof-of-concept findings, CVSS risk prioritization, developer remediation guidance, and re-testing certification.",
  },
  {
    q: "Can our Malware Analyzer, OSINT, or LLM pipelines run privately or on-premises?",
    a: "Yes. We support private cloud, dedicated on-premises, and air-gapped deployments so sensitive applications, investigative leads, and proprietary company data never leave your controlled environment.",
  },
  {
    q: "Who founded Rootsight and is it Startup India (DPIIT) recognized?",
    a: "Rootsight was founded by Sumit Vishnoi, Vishwash Tank, Praveen Sharma, and Udit Chhipa—combining cybersecurity leadership, scalable systems design, DevSecOps, and low-level malware research. Rootsight is officially registered and recognized under Startup India (DPIIT), Government of India.",
  },
  {
    q: "How can we book a demo, scope a VAPT audit, or share an automation problem?",
    a: "Reach out anytime via our contact section or email contact@rootsight.in. Tell us whether you want a Malware Analyzer or OSINT Pipeline demo, a VAPT quote, or a custom LLM workflow built around your team's bottleneck.",
  },
];

export function Stay22Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="pt-24 pb-14 md:pt-24 md:pb-16 bg-[#eadecc] border-b border-[#262222]/10 relative z-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Column with Rive FAQ Character */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#262222]/60">
                Frequently Asked Questions
              </span>
              <h2
                className="font-heading text-3xl sm:text-5xl font-normal leading-[0.95] tracking-tight text-[#262222]"
                style={{ fontFamily: "'Exposure', Georgia, serif" }}
              >
                Everything you need to know
              </h2>
              <p className="text-sm sm:text-base text-[#262222]/80 leading-relaxed font-medium">
                Clear answers about our Static + Dynamic Malware Analyzer, OSINT Pipeline, custom LLM workflow automation, and VAPT services.
              </p>
            </div>

            {/* Sticky Interactive Rive FAQ Animation (faq.riv) */}
            <div className="w-full h-60 sm:h-64 max-w-xs rounded-[24px] overflow-hidden bg-[#ffb200]/15 border border-black/5 shadow-lg relative flex items-center justify-center p-3">
              <RiveAnimation
                src="/stay22/faq.riv"
                stateMachines="State Machine 1"
                fit={Fit.Contain}
                alignment={Alignment.Center}
                autoplay={true}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Right Accordion Questions */}
          <div className="lg:col-span-7 space-y-2.5">
            {ROOTSIGHT_FAQS.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl bg-[#faf4ec] border border-[#262222]/10 overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-black/[0.02] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span
                      className="font-heading text-base sm:text-lg font-normal text-[#262222] tracking-tight leading-snug"
                      style={{ fontFamily: "'Exposure', Georgia, serif" }}
                    >
                      {faq.q}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#262222]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#262222]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1.5 text-[#262222]/85 text-xs sm:text-sm leading-relaxed border-t border-[#262222]/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
