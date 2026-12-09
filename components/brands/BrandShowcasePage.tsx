"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTheme } from "next-themes";
import PreviewFooter from "@/components/preview/PreviewFooter";
import JasmineCrewAlbum from "@/components/brands/JasmineCrewAlbum";
import JasmineCrewBooking from "@/components/brands/JasmineCrewBooking";
import { useLanguage } from "@/i18n/LanguageContext";

const emptySubscribe = () => () => { };

type BrandSlug = "piPower" | "jasmineCrew";

const piPowerHosts = [
  {
    num: "01",
    name: "REDIN",
    src: "/brands/pi-power-redin.jpg",
    darkSrc: "/brands/pi-power-redinDark.png",
    alt: "Redin — Pi Power",
    elevated: false,
    imageClass: "object-[50%_18%] scale-[1.08] group-hover:scale-[1.13]",
  },
  {
    num: "02",
    name: "RAMIAR",
    src: "/brands/pi-power-ramiar.jpg",
    darkSrc: "/brands/pi-power-ramiarDark.png",
    alt: "Ramiar — Pi Power",
    elevated: true,
    imageClass: "object-[50%_18%] scale-[1.08] group-hover:scale-[1.13]",
  },
  {
    num: "03",
    name: "MOHAMMED",
    src: "/brands/pi-power-hama.jpg",
    darkSrc: "/brands/pi-power-hamaDark.png",
    alt: "Mohammed — Pi Power",
    elevated: false,
    imageClass: "object-[50%_18%] scale-[1.08] group-hover:scale-[1.13]",
  },
];

interface BrandConfig {
  logo: string;
  heroImage: string;
  otherBrandHref: string;
  otherBrandName: string;
  accentBg: string;
  accentText: string;
  accentButton: string;
  accentHoverBorder: string;
  accentBackHover: string;
  panelGradient: string;
}

const brandConfigs: Record<BrandSlug, BrandConfig> = {
  piPower: {
    logo: "/brands/pi_power.jpg",
    heroImage: "/brands/pi-power-car.jpg",
    otherBrandHref: "/brands/jasmine-crew",
    otherBrandName: "Jasmine Crew",
    accentBg: "bg-[#E30613]",
    accentText: "text-[#E30613]",
    accentButton: "bg-[#E30613] hover:bg-[#c50510] text-white",
    accentHoverBorder: "hover:border-[#E30613]/40 hover:shadow-[#E30613]/5",
    accentBackHover: "hover:text-[#E30613]",
    panelGradient: "from-[#1a1c20] to-[#0d0e10]",
  },
  jasmineCrew: {
    logo: "/brands/jasmine_crew.jpg",
    heroImage: "/brands/jasmine-crew-hero.jpg",
    otherBrandHref: "/brands/pi-power",
    otherBrandName: "Pi Power",
    accentBg: "bg-[#2D5A3D]",
    accentText: "text-[#2D5A3D] dark:text-[#6EB588]",
    accentButton: "bg-[#2D5A3D] hover:bg-[#234730] text-[#FAF0D7]",
    accentHoverBorder: "hover:border-[#2D5A3D]/50 hover:shadow-[#2D5A3D]/10",
    accentBackHover: "hover:text-[#2D5A3D] dark:hover:text-[#6EB588]",
    panelGradient: "from-[#2D5A3D] to-[#173222]",
  },
};

// Mobile scroll sequence: 1) Ramiar -> 2) Redin -> 3) Mohammed
const mobilePiPowerHosts = [
  piPowerHosts[1], // RAMIAR (first)
  piPowerHosts[0], // REDIN (second on scroll)
  piPowerHosts[2], // MOHAMMED (third on more scroll)
];

function MobileScrollCard({
  host,
  idx,
  isDark,
  isActive,
  smoothProgress,
  onSelect,
}: {
  host: (typeof piPowerHosts)[number];
  idx: number;
  isDark: boolean;
  isActive: boolean;
  smoothProgress: ReturnType<typeof useSpring>;
  onSelect: () => void;
}) {
  // Continuous 1:1 vertical scroll choreography:
  // Upcoming cards sit stacked behind at bottom-left, rise UP into front-center as you scroll,
  // and the previous card glides UP and out of view.
  // idx 0 = RAMIAR   (front at 0.0 -> exits UP by 0.5)
  // idx 1 = REDIN    (bottom-left at 0.0 -> rises UP to front at 0.5 -> exits UP by 1.0)
  // idx 2 = MOHAMMED (deeper bottom-left at 0.0 -> bottom-left at 0.5 -> rises UP to front at 1.0)
  const xRange =
    idx === 0
      ? ["0%", "0%", "0%"]
      : idx === 1
        ? ["-11%", "0%", "0%"]
        : ["-20%", "-11%", "0%"];

  const yRange =
    idx === 0
      ? ["0%", "-115%", "-125%"]
      : idx === 1
        ? ["11%", "0%", "-115%"]
        : ["20%", "11%", "0%"];

  const scaleRange =
    idx === 0
      ? [1, 0.92, 0.88]
      : idx === 1
        ? [0.91, 1, 0.92]
        : [0.83, 0.91, 1];

  const rotateRange =
    idx === 0
      ? [0, -2, -3]
      : idx === 1
        ? [-3.5, 0, -2]
        : [-6.5, -3.5, 0];

  const opacityRange =
    idx === 0
      ? [1, 0, 0]
      : idx === 1
        ? [0.78, 1, 0]
        : [0.52, 0.78, 1];

  const veilOpacityRange =
    idx === 0
      ? [0, 0.15, 0.2]
      : idx === 1
        ? [0.28, 0, 0.15]
        : [0.42, 0.28, 0];

  const x = useTransform(smoothProgress, [0, 0.5, 1], xRange);
  const y = useTransform(smoothProgress, [0, 0.5, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], scaleRange);
  const rotate = useTransform(smoothProgress, [0, 0.5, 1], rotateRange);
  const opacity = useTransform(smoothProgress, [0, 0.5, 1], opacityRange);
  const veilOpacity = useTransform(smoothProgress, [0, 0.5, 1], veilOpacityRange);

  // Stack front-to-back in scroll order: Ramiar (30) above Redin (20) above Mohammed (10)
  // so the departing card smoothly slides up OVER the rising card beneath it
  const zIndex = idx === 0 ? 30 : idx === 1 ? 20 : 10;

  return (
    <motion.div
      onClick={onSelect}
      style={{ x, y, scale, rotate, opacity, zIndex, willChange: "transform, opacity" }}
      className={`absolute w-[74vw] max-w-[315px] h-[94%] max-h-[540px] rounded-2xl bg-white dark:bg-[#171a1d] overflow-hidden border-2 cursor-pointer transition-colors duration-300 ${
        isActive
          ? "border-[#E30613] shadow-[0_25px_65px_-12px_rgba(227,6,19,0.45)]"
          : "border-black/15 dark:border-white/15 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]"
      }`}
    >
      {/* Top Red Motorsport Strip */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-[#E30613] z-20" />

      {/* Top Name Pill */}
      <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-end">
        <span
          className={`px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-md transition-colors ${
            isActive
              ? "bg-[#E30613] text-white"
              : "bg-black/60 text-white/90 backdrop-blur-sm"
          }`}
        >
          {host.name}
        </span>
      </div>

      {/* Full-Width Uncropped Portrait */}
      <Image
        src={isDark ? host.darkSrc : host.src}
        alt={host.alt}
        fill
        priority
        className="object-cover object-[50%_18%]"
        sizes="78vw"
      />

      {/* Smooth dynamic veil on background peeking cards */}
      <motion.div
        style={{ opacity: veilOpacity }}
        className="absolute inset-0 bg-black pointer-events-none"
      />
    </motion.div>
  );
}

function PiPowerHeroShowcase({
  logo,
  eyebrow,
  name,
  tagline,
  ctaLabel,
}: {
  logo: string;
  eyebrow: string;
  name: string;
  tagline: string;
  ctaLabel: string;
}) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = mounted && resolvedTheme === "dark";

  const heroSectionRef = useRef<HTMLElement>(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.45,
  });

  useEffect(() => {
    const updateFromScroll = () => {
      const el = heroSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      rawProgress.set(progress);
      if (progress < 0.25) {
        setActiveMobileIdx(0); // Ramiar
      } else if (progress < 0.75) {
        setActiveMobileIdx(1); // Redin
      } else {
        setActiveMobileIdx(2); // Mohammed
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [rawProgress]);

  const scrollToMobileCard = (idx: number) => {
    const el = heroSectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = idx === 0 ? 0 : idx === 1 ? 0.5 : 1;
    const targetY = el.offsetTop + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      className="relative w-full h-[240vh] md:h-screen min-h-[580px] bg-gradient-to-br from-[#f4f5f8] via-[#ffffff] to-[#e9ebef] dark:from-[#15181c] dark:via-[#1d2128] dark:to-[#111317]"
    >
      {/* Sticky full-viewport stage on mobile (normal full-height on desktop) */}
      <div className="sticky top-0 w-full h-[100dvh] md:h-full min-h-[580px] overflow-hidden">
        {/* Creative Motorsport Geometric Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Bold diagonal Pi Power red racing ribbon across the middle */}
          <div className="absolute -inset-x-20 top-[26%] h-[42%] -skew-y-3 bg-gradient-to-r from-[#E30613]/12 via-[#E30613]/22 to-[#E30613]/10 dark:from-[#E30613]/20 dark:via-[#E30613]/30 dark:to-[#E30613]/15" />

          {/* Glowing red motorsport halos */}
          <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full bg-[#E30613]/15 dark:bg-[#E30613]/25 blur-[130px]" />
          <div className="absolute -bottom-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#E30613]/10 dark:bg-[#E30613]/20 blur-[110px]" />

          {/* Subtle diagonal speed-line pattern */}
          <div
            className="absolute inset-0 opacity-[0.045] dark:opacity-[0.05]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 20px)",
            }}
          />

          {/* Subtle oversized PI POWER watermark */}
          <div className="hidden md:flex absolute inset-x-0 top-20 justify-center select-none">
            <span className="font-serif text-[11rem] lg:text-[15rem] xl:text-[18rem] leading-none text-black/[0.035] dark:text-white/[0.04] tracking-wider uppercase whitespace-nowrap">
              PI POWER
            </span>
          </div>
        </div>

        {/* MOBILE CONTINUOUS 1:1 SCROLL-DRIVEN STACKED DRIVER CARDS (Ramiar -> Redin -> Mohammed) */}
        <div
          dir="ltr"
          className="md:hidden absolute inset-0 flex items-center justify-center px-4 pt-20 pb-32 z-10"
        >
          <div className="relative w-full h-full max-w-[380px] flex items-center justify-center">
            {mobilePiPowerHosts.map((host, idx) => (
              <MobileScrollCard
                key={host.num}
                host={host}
                idx={idx}
                isDark={isDark}
                isActive={idx === activeMobileIdx}
                smoothProgress={smoothProgress}
                onSelect={() => scrollToMobileCard(idx)}
              />
            ))}
          </div>
        </div>

        {/* DESKTOP 3-Card Spaced Driver Frames (Left: Redin, Middle Elevated: Ramiar, Right: Mohammed) */}
        <div
          dir="ltr"
          className="hidden md:grid absolute inset-0 max-w-[1440px] mx-auto grid-cols-3 gap-7 px-10 pt-28 pb-6 items-end z-10"
        >
          {piPowerHosts.map((host, idx) => (
            <motion.div
              key={host.num}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: host.elevated ? -24 : -13, scale: 1.02 }}
              transition={{
                opacity: { duration: 0.65, delay: idx * 0.12 },
                y: { type: "spring", stiffness: 260, damping: 22 },
                scale: { type: "spring", stiffness: 260, damping: 22 },
              }}
              className={`group relative w-full rounded-3xl bg-white dark:bg-[#171a1d] overflow-hidden border-2 cursor-pointer transition-colors duration-300 ${host.elevated
                  ? "h-[96%] -translate-y-3 border-[#E30613] shadow-[0_25px_70px_-15px_rgba(227,6,19,0.4)] z-20"
                  : "h-[89%] border-black/10 dark:border-white/15 hover:border-[#E30613] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] hover:shadow-[0_25px_60px_-12px_rgba(227,6,19,0.3)] z-10"
                }`}
            >
              {/* Top Red Motorsport Strip */}
              <div className="absolute top-0 inset-x-0 h-2 bg-[#E30613] z-20" />

              {/* Top Name Pill */}
              <div className="absolute top-5 inset-x-5 z-20 flex items-center justify-end">
                <span className="px-3.5 py-1 rounded-full bg-[#E30613] text-white text-sm font-bold tracking-widest uppercase shadow-md truncate max-w-full">
                  {host.name}
                </span>
              </div>

              {/* Full-Height Portrait — switches automatically with Light/Dark theme */}
              <Image
                src={isDark ? host.darkSrc : host.src}
                alt={host.alt}
                fill
                priority
                className={`object-cover transition-transform duration-700 ${host.imageClass}`}
                sizes="33vw"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom sleek dark gradient for hero text readability (pointer-events-none so card hover works everywhere) */}
        <div className="absolute bottom-0 inset-x-0 h-[44%] sm:h-[34%] bg-gradient-to-t from-black/95 via-black/65 to-transparent z-30 pointer-events-none" />

        {/* Hero Title + Horizontal Red Line + Tagline Centered, GET IN TOUCH at Bottom-End */}
        <div className="relative z-40 w-full h-full flex flex-col justify-end pb-5 md:pb-6 pointer-events-none">
          <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-2.5">
            {/* Mobile Scroll Progress Indicator Pills (Ramiar · Redin · Mohammed) */}
            <div className="md:hidden flex items-center gap-2 pointer-events-auto mb-0.5" dir="ltr">
              {mobilePiPowerHosts.map((host, idx) => {
                const isCurrent = idx === activeMobileIdx;
                return (
                  <button
                    key={host.num}
                    type="button"
                    onClick={() => scrollToMobileCard(idx)}
                    aria-label={host.name}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent ? "w-7 bg-[#E30613]" : "w-2 bg-white/40"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex flex-col items-center pointer-events-auto">
              <div className="flex items-center justify-center gap-2.5 mb-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo}
                  alt={name}
                  width={38}
                  height={38}
                  className="w-8 h-8 md:w-9 md:h-9 rounded-lg object-cover border border-white/25 shadow-lg"
                />
                <span className="text-white font-bold text-sm md:text-base tracking-widest uppercase">
                  {eyebrow}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="font-serif text-[2.75rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem] leading-[0.95] tracking-normal text-[#E30613] uppercase"
                style={{ textShadow: "0px 6px 24px rgba(0,0,0,0.5)" }}
              >
                {name}
              </motion.h1>

              {/* Horizontal Red Accent Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-24 sm:w-32 md:w-40 h-1 bg-[#E30613] rounded-full mt-1.5 origin-center"
              />

              <p className="text-xs sm:text-sm md:text-base text-white/90 max-w-xl mt-2 leading-relaxed">
                {tagline}
              </p>
            </div>

            <Link
              href="/#contact"
              className="pointer-events-auto md:absolute md:end-10 md:bottom-0 shrink-0 px-6 py-2 md:px-8 md:py-2.5 rounded-full border border-white text-white text-sm font-medium tracking-wide uppercase bg-transparent hover:bg-[#E30613] hover:border-[#E30613] hover:text-white transition-all duration-300"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BrandShowcasePage({ brand }: { brand: BrandSlug }) {
  const { t } = useLanguage();
  const config = brandConfigs[brand];
  const content = t.brands[brand];
  const common = t.brands.common;

  const pageBg =
    brand === "jasmineCrew"
      ? "bg-[#FAF7F0] dark:bg-[#0f1a14]"
      : "bg-background";

  return (
    <main className={`w-full min-h-screen relative ${pageBg}`}>
      {/* Brand Hero */}
      {brand === "piPower" ? (
        <PiPowerHeroShowcase
          logo={config.logo}
          eyebrow={content.eyebrow}
          name={content.name}
          tagline={content.tagline}
          ctaLabel={common.contactCta}
        />
      ) : (
        <JasmineCrewAlbum />
      )}

      {/* About / Overview Split Card (matches Home About section) */}
      <section className={`py-8 md:py-12 ${pageBg}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-card rounded-3xl border border-card-border overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Story & Highlights */}
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className={`font-bold text-base md:text-lg lg:text-xl tracking-widest uppercase mb-2 ${config.accentText}`}>
                  {common.partOfJasmine}
                </span>
                <h2 className="font-sans font-bold text-2xl md:text-3xl lg:text-4xl text-text-main mb-6 tracking-tight">
                  {content.aboutTitle}
                </h2>
                <p className="text-text-main text-base md:text-lg lg:text-xl leading-relaxed text-start mb-10 max-w-[560px]">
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

              {/* Visual Showcase Panel */}
              <div className="relative min-h-[280px] sm:min-h-[340px] md:min-h-[420px] lg:min-h-0 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${config.panelGradient}`} />
                <Image
                  src={config.heroImage}
                  alt={content.name}
                  fill
                  className={
                    brand === "piPower"
                      ? "object-cover object-[48%_56%] scale-[1.14] md:scale-[1.28]"
                      : "object-cover object-center"
                  }
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-6 start-6 end-6 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={config.logo}
                    alt={content.name}
                    width={56}
                    height={56}
                    className="w-14 h-14 rounded-2xl object-cover border border-white/25 shadow-lg shrink-0"
                  />
                  <div>
                    <p className="text-white font-bold text-lg md:text-xl leading-tight">
                      {content.name}
                    </p>
                    <p className="text-white/80 text-xs md:text-sm mt-0.5">
                      {content.badgeLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Focus On — 3-Card Grid (matches CoreServices card design) */}
      <section className={`py-8 md:py-12 ${pageBg}`}>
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
                  <span className={`text-xs md:text-sm font-bold tracking-widest uppercase ${config.accentText}`}>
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

      {/* Jasmine Crew Offers & Quick Booking Inquiry Form */}
      {brand === "jasmineCrew" && <JasmineCrewBooking />}

      {/* Brand Social Media Section */}
      <section id="socials" className={`py-6 md:py-10 ${pageBg}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className={`text-xs md:text-sm font-bold tracking-widest uppercase ${config.accentText}`}>
              {common.socials.eyebrow}
            </span>
            <h2 className="font-sans font-bold text-2xl md:text-4xl text-text-main mt-2 tracking-tight uppercase">
              {brand === "piPower"
                ? common.socials.piPowerTitle
                : common.socials.jasmineCrewTitle}
            </h2>
          </motion.div>
        </div>

        {brand === "piPower" ? (
          <div className="space-y-6">
            {/* Featured YouTube Showcase — exact 16:9 video with zero black bars & fits on 1 screen */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[#E30613]/40 bg-gradient-to-br from-[#E30613] via-[#9e040d] to-[#120809] p-4 sm:p-6 md:p-8 shadow-xl shadow-[#E30613]/20 flex flex-col gap-4 sm:gap-5"
              >
                {/* Decorative glowing orbs */}
                <div className="absolute -top-20 -end-16 w-72 h-72 rounded-full bg-white/15 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 start-10 w-64 h-64 rounded-full bg-black/30 blur-3xl pointer-events-none" />

                {/* Top Header Row: Title + CTA */}
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3.5 max-w-3xl">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-white text-[#E30613] flex items-center justify-center shrink-0 shadow-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[#E30613] text-[10px] font-bold tracking-widest uppercase">
                          {common.socials.featuredBadge}
                        </span>
                        <span className="text-white/85 text-xs font-medium tracking-wide" dir="ltr">
                          @PIPOWER_KRD
                        </span>
                      </div>
                      <p className="hidden sm:block text-white/90 text-xs md:text-sm mt-1 leading-relaxed">
                        {common.socials.youtubeSubtitle}
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://www.youtube.com/@PIPOWER_KRD"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#E30613] font-bold text-xs tracking-widest uppercase shrink-0 shadow-lg hover:bg-black hover:text-white transition-colors duration-300"
                  >
                    <span>{common.socials.youtubeCta}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>

                {/* Exact 16:9 Video Player — capped by viewport height so zero black bars & zero overflow */}
                <div className="relative z-10 w-full max-w-[calc(72vh*16/9)] mx-auto aspect-video rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/aY3XsWWLgvA?rel=0"
                    title="جوانییەكانی BMW 340i لە دڵی كوردستانەوە ببینە!"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
              </motion.div>
            </div>

            {/* Compact Instagram & Facebook Pills */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-10">
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.instagram.com/pipower.krd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 ps-2 pe-5 py-2 rounded-full bg-card border border-card-border hover:border-[#E30613] hover:bg-[#E30613] hover:text-white hover:shadow-lg hover:shadow-[#E30613]/20 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="w-9 h-9 rounded-full bg-[#E30613]/10 text-[#E30613] group-hover:bg-white/20 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-bold text-text-main group-hover:text-white transition-colors">
                      {common.socials.instagramLabel}
                    </span>
                    <span className="text-[11px] text-text-muted group-hover:text-white/85 transition-colors" dir="ltr">
                      @pipower.krd
                    </span>
                  </span>
                </a>

                <a
                  href="https://www.facebook.com/pipower.krd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 ps-2 pe-5 py-2 rounded-full bg-card border border-card-border hover:border-[#E30613] hover:bg-[#E30613] hover:text-white hover:shadow-lg hover:shadow-[#E30613]/20 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="w-9 h-9 rounded-full bg-[#E30613]/10 text-[#E30613] group-hover:bg-white/20 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-bold text-text-main group-hover:text-white transition-colors">
                      {common.socials.facebookLabel}
                    </span>
                    <span className="text-[11px] text-text-muted group-hover:text-white/85 transition-colors" dir="ltr">
                      pipower.krd
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Jasmine Crew — Sleek Compact WhatsApp, Instagram & Facebook Pills (Forest Green & Warm Cream) */
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/9647712390606"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 ps-2 pe-5 py-2 rounded-full bg-card border border-card-border hover:border-[#2D5A3D] hover:bg-[#2D5A3D] hover:shadow-lg hover:shadow-[#2D5A3D]/25 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-[#2D5A3D]/12 text-[#2D5A3D] dark:text-[#6EB588] group-hover:bg-[#FAF0D7] group-hover:text-[#2D5A3D] flex items-center justify-center shrink-0 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.46-8.42zM12.06 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.87-9.91 9.87zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-bold text-text-main group-hover:text-[#FAF0D7] transition-colors">
                    {common.socials.whatsappLabel}
                  </span>
                  <span className="text-[11px] text-text-muted group-hover:text-[#FAF0D7]/80 transition-colors" dir="ltr">
                    0771 239 0606
                  </span>
                </span>
              </a>

              <a
                href="https://www.instagram.com/jasmine__crew/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 ps-2 pe-5 py-2 rounded-full bg-card border border-card-border hover:border-[#2D5A3D] hover:bg-[#2D5A3D] hover:shadow-lg hover:shadow-[#2D5A3D]/25 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-[#2D5A3D]/12 text-[#2D5A3D] dark:text-[#6EB588] group-hover:bg-[#FAF0D7] group-hover:text-[#2D5A3D] flex items-center justify-center shrink-0 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-bold text-text-main group-hover:text-[#FAF0D7] transition-colors">
                    {common.socials.instagramLabel}
                  </span>
                  <span className="text-[11px] text-text-muted group-hover:text-[#FAF0D7]/80 transition-colors" dir="ltr">
                    @jasmine__crew
                  </span>
                </span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61576733173090"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 ps-2 pe-5 py-2 rounded-full bg-card border border-card-border hover:border-[#2D5A3D] hover:bg-[#2D5A3D] hover:shadow-lg hover:shadow-[#2D5A3D]/25 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-[#2D5A3D]/12 text-[#2D5A3D] dark:text-[#6EB588] group-hover:bg-[#FAF0D7] group-hover:text-[#2D5A3D] flex items-center justify-center shrink-0 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-bold text-text-main group-hover:text-[#FAF0D7] transition-colors">
                    {common.socials.facebookLabel}
                  </span>
                  <span className="text-[11px] text-text-muted group-hover:text-[#FAF0D7]/80 transition-colors" dir="ltr">
                    Jasmine Staff
                  </span>
                </span>
              </a>
            </div>
          </div>
        )}
      </section>

      <PreviewFooter />
    </main>
  );
}
