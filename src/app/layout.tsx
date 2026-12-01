import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#24133b",
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  title: "ROOTSIGHT | Malware Analysis, OSINT Intelligence, LLM Automation & VAPT",
  description:
    "Rootsight builds static & dynamic app malware analysis to track where data goes, automated OSINT investigation pipelines, custom LLM workflow automation, and full-spectrum VAPT services. Startup India (DPIIT) Registered.",
  keywords: [
    "Rootsight",
    "Rootsight Cyber Technologies",
    "Malware Analyzer",
    "Static and Dynamic Analysis",
    "App Data Flow Analysis",
    "OSINT Pipeline",
    "Investigation Intelligence",
    "LLM Workflow Automation",
    "Custom AI Automation",
    "VAPT Services",
    "Penetration Testing",
    "Startup India",
  ],
  openGraph: {
    title: "ROOTSIGHT | Malware Analysis, OSINT Intelligence, LLM Automation & VAPT",
    description:
      "Uncover where app data goes with static & dynamic malware analysis, investigate any target with our OSINT pipeline, automate workflows with custom LLMs, and secure systems with VAPT.",
    siteName: "ROOTSIGHT",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#24133b] text-[#262222] antialiased selection:bg-[#ffb200] selection:text-[#262222]"
      >
        {children}
      </body>
    </html>
  );
}
