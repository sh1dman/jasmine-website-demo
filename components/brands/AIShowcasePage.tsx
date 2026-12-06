"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import PreviewFooter from "@/components/preview/PreviewFooter";
import { useLanguage } from "@/i18n/LanguageContext";

export type AIBrandSlug = "wilzAi" | "easyAi" | "lucidAi";

interface AIBrandConfig {
  slug: AIBrandSlug;
  route: string;
  logo: string;
  websiteUrl: string;
  websiteDisplay: string;
  accentBg: string;
  accentText: string;
  accentSoftBg: string;
  accentBorder: string;
  accentHoverBorder: string;
  accentBackHover: string;
  accentButton: string;
  heroGlowPrimary: string;
  heroGlowSecondary: string;
  panelGradient: string;
  ctaGradient: string;
  ctaButton: string;
  badgeDot: string;
  logoBg: string;
}

const aiBrandConfigs: Record<AIBrandSlug, AIBrandConfig> = {
  wilzAi: {
    slug: "wilzAi",
    route: "/brands/wilz-ai",
    logo: "/brands/wilz-ai.svg",
    websiteUrl: "https://carai.jasmine.krd/",
    websiteDisplay: "carai.jasmine.krd",
    accentBg: "bg-[#2E3192]",
    accentText: "text-[#2E3192] dark:text-[#8E92F5]",
    accentSoftBg: "bg-[#2E3192]/10 dark:bg-[#2E3192]/30",
    accentBorder: "border-[#2E3192]/35",
    accentHoverBorder: "hover:border-[#2E3192]/60 hover:shadow-[#2E3192]/15",
    accentBackHover: "hover:text-[#2E3192] dark:hover:text-[#8E92F5]",
    accentButton:
      "bg-[#2E3192] hover:bg-[#232675] text-white shadow-lg shadow-[#2E3192]/30",
    heroGlowPrimary: "bg-[#2E3192]/22 dark:bg-[#2E3192]/35",
    heroGlowSecondary: "bg-[#565AC2]/16 dark:bg-[#565AC2]/22",
    panelGradient: "from-[#2E3192] via-[#1f226b] to-[#121442]",
    ctaGradient: "from-[#2E3192] via-[#232675] to-[#131545]",
    ctaButton: "bg-white text-[#2E3192] hover:bg-[#121442] hover:text-white",
    badgeDot: "bg-[#A6A7D0]",
    logoBg: "bg-[#2E3192]",
  },
  easyAi: {
    slug: "easyAi",
    route: "/brands/easy-ai",
    logo: "/brands/easy-ai.svg",
    websiteUrl: "https://app.tryeasy.org/ckb",
    websiteDisplay: "app.tryeasy.org",
    accentBg: "bg-[#7557FF]",
    accentText: "text-[#6344F5] dark:text-[#A594FF]",
    accentSoftBg: "bg-[#7557FF]/10 dark:bg-[#7557FF]/20",
    accentBorder: "border-[#7557FF]/30",
    accentHoverBorder: "hover:border-[#7557FF]/50 hover:shadow-[#7557FF]/15",
    accentBackHover: "hover:text-[#6344F5] dark:hover:text-[#A594FF]",
    accentButton:
      "bg-[#7557FF] hover:bg-[#5e41e6] text-white shadow-lg shadow-[#7557FF]/30",
    heroGlowPrimary: "bg-[#7557FF]/20 dark:bg-[#7557FF]/30",
    heroGlowSecondary: "bg-[#00E5FF]/15 dark:bg-[#00E5FF]/20",
    panelGradient: "from-[#14152c] via-[#1d1c44] to-[#0f1326]",
    ctaGradient: "from-[#6746F5] via-[#3c279e] to-[#14152c]",
    ctaButton: "bg-white text-[#5a3fe0] hover:bg-[#00E5FF] hover:text-[#14152c]",
    badgeDot: "bg-[#00E5FF]",
    logoBg: "bg-[#14152c]",
  },
  lucidAi: {
    slug: "lucidAi",
    route: "/brands/lucid-ai",
    logo: "/brands/lucid-ai.svg",
    websiteUrl: "https://lucid.jasmine.krd/en",
    websiteDisplay: "lucid.jasmine.krd",
    accentBg: "bg-[#F26522]",
    accentText: "text-[#E55312] dark:text-[#FF8547]",
    accentSoftBg: "bg-[#F26522]/10 dark:bg-[#F26522]/20",
    accentBorder: "border-[#F26522]/30",
    accentHoverBorder: "hover:border-[#F26522]/50 hover:shadow-[#F26522]/15",
    accentBackHover: "hover:text-[#E55312] dark:hover:text-[#FF8547]",
    accentButton:
      "bg-[#F26522] hover:bg-[#d95416] text-white shadow-lg shadow-[#F26522]/30",
    heroGlowPrimary: "bg-[#F26522]/18 dark:bg-[#F26522]/28",
    heroGlowSecondary: "bg-[#FBBF24]/16 dark:bg-[#F59E0B]/20",
    panelGradient: "from-[#2b150c] via-[#1f1410] to-[#140d0a]",
    ctaGradient: "from-[#F26522] via-[#c7480e] to-[#261209]",
    ctaButton: "bg-white text-[#d95416] hover:bg-[#1c110c] hover:text-white",
    badgeDot: "bg-[#FBBF24]",
    logoBg: "bg-white",
  },
};

const allAiSlugs: AIBrandSlug[] = ["wilzAi", "easyAi", "lucidAi"];

function ExternalLinkIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 rtl:-scale-x-100"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function SparkleIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
    </svg>
  );
}

export default function AIShowcasePage({ brand }: { brand: AIBrandSlug }) {
  const { isRtl, t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const config = aiBrandConfigs[brand];
  const content = t.brands[brand];
  const common = t.brands.common;
  const aiCommon = common.ai;

  const otherAiBrands = allAiSlugs
    .filter((slug) => slug !== brand)
    .map((slug) => ({
      slug,
      config: aiBrandConfigs[slug],
      content: t.brands[slug],
    }));

  return (
    <main className="w-full min-h-screen bg-background relative overflow-x-hidden">
      {/* Ambient Hero Glows */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[620px] overflow-hidden">
        <div
          className={`absolute -top-24 start-1/4 w-[480px] h-[480px] rounded-full blur-[130px] ${config.heroGlowPrimary}`}
        />
        <div
          className={`absolute top-28 end-1/4 w-[380px] h-[380px] rounded-full blur-[120px] ${config.heroGlowSecondary}`}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-36 pb-10 md:pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-8">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-xs md:text-sm font-medium tracking-widest uppercase text-text-muted transition-colors ${config.accentBackHover}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="rtl:rotate-180"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            {common.backHome}
          </Link>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column — Brand Identity & Summary */}
            <div className="lg:col-span-6 flex items-stretch">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`w-2.5 md:w-3.5 rounded-full origin-top shrink-0 ${config.accentBg}`}
              />
              <motion.div
                initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="flex flex-col ps-5 md:ps-7 justify-center"
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.logo}
                    alt={content.name}
                    width={48}
                    height={48}
                    className={`w-11 h-11 md:w-12 md:h-12 rounded-xl object-contain p-1 border border-card-border shadow-sm ${config.logoBg}`}
                  />
                  <div className="flex flex-col">
                    <span
                      className={`font-bold text-xs md:text-sm tracking-widest uppercase ${config.accentText}`}
                    >
                      {content.eyebrow}
                    </span>
                    <span className="text-[11px] font-medium tracking-widest uppercase text-text-muted">
                      {common.partOfJasmine}
                    </span>
                  </div>
                </div>

                <h1 className="font-serif text-[3.25rem] sm:text-[4.25rem] md:text-[5.25rem] lg:text-[6rem] leading-[0.98] tracking-normal text-text-main uppercase">
                  {content.name}
                </h1>

                <p className="text-text-muted text-base md:text-lg max-w-xl mt-4 leading-relaxed">
                  {content.tagline}
                </p>

                {/* Capability Pills */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {content.capabilities.map((cap, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-card-border bg-card/85 text-text-main`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${config.accentBg}`} />
                      {cap}
                    </span>
                  ))}
                </div>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 mt-7">
                  <a
                    href="#launch-web"
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 ${config.accentButton}`}
                  >
                    <span>{aiCommon.scrollToWeb}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </a>

                  <a
                    href={config.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-card-border bg-card/90 text-xs md:text-sm font-medium text-text-main hover:border-text-muted/60 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{config.websiteDisplay}</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Column — Interactive "What It Does" Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div
                className={`relative rounded-3xl border border-white/10 bg-gradient-to-br ${config.panelGradient} p-5 sm:p-6 md:p-7 shadow-2xl text-white overflow-hidden`}
              >
                {/* Decorative Grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                    backgroundSize: "22px 22px",
                  }}
                />

                {/* Top Window Bar */}
                <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.logo}
                      alt={content.name}
                      width={28}
                      height={28}
                      className={`w-7 h-7 rounded-lg object-contain p-0.5 ${config.logoBg}`}
                    />
                    <span className="text-xs font-bold tracking-widest uppercase text-white/90">
                      {aiCommon.previewLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5" dir="ltr">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className={`w-2.5 h-2.5 rounded-full ${config.badgeDot}`} />
                  </div>
                </div>

                {/* Interactive Mode Tabs */}
                <div className="relative z-10 flex flex-wrap gap-2 mt-4">
                  {content.preview.tabs.map((tab, idx) => {
                    const isActive = activeTab === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveTab(idx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? `${config.accentBg} text-white shadow-md`
                            : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Simulated User Prompt */}
                <div className="relative z-10 mt-5 rounded-2xl bg-white/[0.07] border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-white/55 mb-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${config.badgeDot}`} />
                    <span>{content.preview.tabs[activeTab]}</span>
                  </div>
                  <p className="text-sm md:text-[15px] text-white/95 leading-relaxed">
                    {content.preview.prompt}
                  </p>
                </div>

                {/* Simulated AI Output */}
                <div className="relative z-10 mt-4 rounded-2xl bg-black/35 border border-white/12 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-white mb-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-lg ${config.accentBg} text-white`}
                    >
                      <SparkleIcon size={13} />
                    </span>
                    <span>{content.preview.responseTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {content.preview.responseBody}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-white/10">
                    {content.preview.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5"
                      >
                        <p className="text-[10px] font-semibold tracking-widest uppercase text-white/55">
                          {metric.label}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About / Overview Split Card */}
      <section className="py-8 md:py-12 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-card rounded-3xl border border-card-border overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Story & Stats */}
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <span
                  className={`font-bold text-sm md:text-base tracking-widest uppercase mb-2 ${config.accentText}`}
                >
                  {common.partOfJasmine}
                </span>
                <h2 className="font-sans font-bold text-2xl md:text-3xl lg:text-4xl text-text-main mb-5 tracking-tight">
                  {content.aboutTitle}
                </h2>
                <p className="text-text-main text-base md:text-lg leading-relaxed text-start mb-9 max-w-[560px]">
                  {content.aboutText}
                </p>

                <div className="w-full max-w-[560px] h-px bg-card-border mb-6" />

                <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-[560px]">
                  {content.stats.map((stat, idx) => (
                    <div key={idx} className="flex flex-col">
                      <p className="text-xs md:text-sm font-bold text-text-main tracking-widest uppercase">
                        {stat.title}
                      </p>
                      <p className="text-[10px] md:text-xs text-text-muted tracking-widest uppercase mt-0.5">
                        {stat.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Branded Visual Showcase Panel */}
              <div
                className={`relative min-h-[280px] sm:min-h-[340px] lg:min-h-0 bg-gradient-to-br ${config.panelGradient} p-8 md:p-12 flex flex-col justify-between overflow-hidden`}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />
                <div
                  className={`pointer-events-none absolute -top-20 -end-20 w-72 h-72 rounded-full blur-3xl ${config.heroGlowPrimary}`}
                />
                <div
                  className={`pointer-events-none absolute -bottom-24 -start-16 w-64 h-64 rounded-full blur-3xl ${config.heroGlowSecondary}`}
                />

                {/* Top Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-[11px] font-bold tracking-widest uppercase">
                    <span className={`w-2 h-2 rounded-full ${config.badgeDot}`} />
                    {aiCommon.liveBadge}
                  </span>
                  <span
                    dir="ltr"
                    className="text-xs font-medium text-white/70 tracking-wide"
                  >
                    {config.websiteDisplay}
                  </span>
                </div>

                {/* Center Emblem */}
                <div className="relative z-10 my-8 flex flex-col items-center text-center">
                  <div className="relative">
                    <div
                      className={`absolute -inset-4 rounded-3xl blur-2xl opacity-60 ${config.accentBg}`}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.logo}
                      alt={content.name}
                      width={88}
                      height={88}
                      className={`relative w-20 h-20 md:w-24 md:h-24 rounded-2xl object-contain p-2 border border-white/25 shadow-2xl ${config.logoBg}`}
                    />
                  </div>
                  <p className="font-serif text-3xl md:text-4xl text-white tracking-wider uppercase mt-5">
                    {content.name}
                  </p>
                  <p className="text-white/75 text-xs md:text-sm mt-1 max-w-sm">
                    {content.badgeLabel}
                  </p>
                </div>

                {/* Bottom Capability Bar */}
                <div className="relative z-10 flex flex-wrap justify-center gap-2">
                  {content.capabilities.map((cap, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/85 text-[11px] font-medium"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works — 3-Step Flow */}
      <section className="py-8 md:py-12 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span
              className={`text-xs md:text-sm font-bold tracking-widest uppercase ${config.accentText}`}
            >
              {aiCommon.howItWorksEyebrow}
            </span>
            <h2 className="font-sans font-bold text-2xl md:text-4xl text-text-main mt-2 tracking-tight uppercase">
              {aiCommon.howItWorksTitle}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-card rounded-2xl border border-card-border p-6 md:p-8 hover:shadow-xl transition-all duration-300 ${config.accentHoverBorder}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl font-serif text-xl tracking-wider ${config.accentSoftBg} ${config.accentText}`}
                  >
                    0{i + 1}
                  </span>
                  <div className={`h-1 w-10 rounded-full opacity-40 ${config.accentBg}`} />
                </div>
                <h3 className="font-bold text-text-main text-lg md:text-xl mb-2.5 leading-snug">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What It Does — 3-Card Feature Highlights Grid */}
      <section className="py-8 md:py-12 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-sans font-bold text-2xl md:text-4xl text-text-main mb-8 tracking-tight uppercase"
          >
            {content.highlightsTitle}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-card rounded-2xl border border-card-border p-6 md:p-8 hover:shadow-xl transition-all duration-300 flex flex-col ${config.accentHoverBorder}`}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${config.accentBg}`} />
                  <span
                    className={`text-xs md:text-sm font-bold tracking-widest uppercase ${config.accentText}`}
                  >
                    {item.category}
                  </span>
                </div>
                <h3 className="font-bold text-text-main text-lg md:text-xl mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* End-of-Screen Official Website Launch Section */}
      <section id="launch-web" className="py-10 md:py-16 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${config.ctaGradient} p-8 sm:p-10 md:p-14 shadow-2xl border border-white/15`}
          >
            {/* Ambient Orbs */}
            <div className="pointer-events-none absolute -top-24 -end-16 w-80 h-80 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 start-10 w-72 h-72 rounded-full bg-black/30 blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.logo}
                    alt={content.name}
                    width={44}
                    height={44}
                    className={`w-11 h-11 rounded-xl object-contain p-1 border border-white/25 shadow-lg ${config.logoBg}`}
                  />
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[11px] font-bold tracking-widest uppercase">
                    <span className={`w-2 h-2 rounded-full ${config.badgeDot}`} />
                    {aiCommon.officialWebsite}
                  </span>
                </div>

                <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight">
                  {content.webCtaTitle}
                </h2>
                <p className="text-white/85 text-sm sm:text-base md:text-lg mt-3 leading-relaxed">
                  {content.webCtaSubtitle}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/25 border border-white/15 text-white/90 text-xs sm:text-sm font-medium" dir="ltr">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{config.websiteUrl}</span>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                <a
                  href={config.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase shadow-xl transition-all duration-300 hover:-translate-y-0.5 ${config.ctaButton}`}
                >
                  <span>{content.webCtaButton}</span>
                  <ExternalLinkIcon size={17} />
                </a>
                <span className="text-xs text-white/75 px-2">
                  {aiCommon.visitWebLabel}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Explore Other AI Platforms */}
          <div className="pt-2">
            <p className="text-xs font-bold tracking-widest uppercase text-text-muted mb-4">
              {aiCommon.exploreOtherAi}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherAiBrands.map((other) => (
                <Link
                  key={other.slug}
                  href={other.config.route}
                  className={`group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-card-border transition-all duration-300 hover:shadow-lg ${other.config.accentHoverBorder}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={other.config.logo}
                      alt={other.content.name}
                      width={44}
                      height={44}
                      className={`w-11 h-11 rounded-xl object-contain p-1 border border-card-border shrink-0 ${other.config.logoBg}`}
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-text-main text-base truncate">
                        {other.content.name}
                      </p>
                      <p className="text-xs text-text-muted truncate mt-0.5">
                        {other.content.eyebrow}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase shrink-0 ${other.config.accentText}`}
                  >
                    <span>{common.exploreOther}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PreviewFooter />
    </main>
  );
}
