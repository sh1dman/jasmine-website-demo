"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const defaultServices = [
  {
    category: "PRODUCTION",
    title: "AUTOMOTIVE VISUAL\nPRODUCTION",
    image: "/preview/car-hero.png",
    description: "We capture vehicles through cinematic videography and high-end photography, showcasing design, motion, and performance with precision and luxury detail.",
  },
  {
    category: "DIGITAL",
    title: "SOCIAL MEDIA MANAGEMENT\n& ADVERTISING",
    image: "/preview/car-rear.png",
    description: "We manage digital presence through consistent content creation, professional copywriting, and targeted advertising campaigns that attract real automotive clients.",
  },
  {
    category: "BRANDING",
    title: "STRATEGIC BRANDING\n& GRAPHIC DESIGN",
    image: "/preview/car-side.png",
    description: "We build strong brand identities and create refined visual materials, including brochures, catalogues, posters, and premium automotive assets.",
  },
  {
    category: "EVENTS",
    title: "EVENT MANAGEMENT\n& SPECIAL EVENTS",
    image: "/preview/car-hero.png",
    description: "We transform automotive launches and experiences into premium events, handling showroom openings, VIP test drives, and full creative coverage.",
  },
  {
    category: "TECHNOLOGY",
    title: "PROFESSIONAL TECHNOLOGY\nSOLUTIONS",
    image: "/preview/car-rear.png",
    description: "We provide digital and technical solutions that support modern automotive businesses and enhance workflow, presentation, and customer experience.",
  },
  {
    category: "INCUBATOR",
    title: "CREATIVE\nINCUBATOR",
    image: "/preview/car-side.png",
    description: "We develop and mentor emerging creative talent through hands-on training in multimedia production, helping elevate industry standards in the region.",
  },
];

interface ServiceItem {
  category: string;
  title: string;
  image: string;
  description: string;
}

interface CoreServicesData {
  title?: string;
  services?: ServiceItem[];
}

export default function CoreServices({ data }: { data?: CoreServicesData }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStateRef = useRef<{ isDown: boolean; startX: number; startScrollLeft: number }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const { lang, isRtl, t } = useLanguage();

  const pauseAutoScroll = () => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    isPausedRef.current = true;
  };

  const resumeAutoScroll = (delayMs = 0) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (delayMs > 0) {
      resumeTimerRef.current = setTimeout(() => {
        isPausedRef.current = false;
      }, delayMs);
    } else {
      isPausedRef.current = false;
    }
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const baseServices: ServiceItem[] = data?.services || defaultServices;
  const displayServices = baseServices.map((service: ServiceItem, i: number) => {
    if (lang !== "en" && t.coreServices.services[i]) {
      return {
        ...service,
        category: t.coreServices.services[i].category,
        title: t.coreServices.services[i].title,
        description: t.coreServices.services[i].description,
      };
    }
    return service;
  });
  const loopServices = [...displayServices, ...displayServices];
  const title = lang !== "en" ? t.coreServices.title : (data?.title || t.coreServices.title);

  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = displayServices.length;

  // Auto-swipe continuously right-to-left (cards move left)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let rafId: number;
    let lastTime = performance.now();
    const pixelsPerSecond = 48;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !dragStateRef.current.isDown) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += pixelsPerSecond * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [displayServices.length]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: scrollRef.current.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown || !scrollRef.current) return;
    e.preventDefault();
    const walk = e.clientX - dragStateRef.current.startX;
    scrollRef.current.scrollLeft = dragStateRef.current.startScrollLeft - walk;
  };

  const endDrag = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.children[0]?.clientWidth || 350;
    const gap = 24;
    const step = cardWidth + gap;
    const scrollAmount = direction === "left" ? -step : step;
    scrollRef.current.scrollBy({ left: isRtl ? -scrollAmount : scrollAmount, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth } = scrollRef.current;
    const halfWidth = scrollWidth / 2;
    if (halfWidth <= 0) return;
    const normalized = ((scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const page = Math.floor((normalized / halfWidth) * totalPages) % totalPages;
    setCurrentPage(page);
  };

  return (
    <section id="services" className="py-8 md:py-12 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-text-main mb-10 tracking-tight"
        >
          {title}
        </motion.h2>
      </div>

      {/* Scrollable Cards — auto-swipes right to left */}
      <div className="relative">
        <div
          ref={scrollRef}
          dir="ltr"
          onScroll={handleScroll}
          onMouseEnter={pauseAutoScroll}
          onMouseLeave={() => {
            resumeAutoScroll(0);
            endDrag();
          }}
          onTouchStart={pauseAutoScroll}
          onTouchEnd={() => resumeAutoScroll(1000)}
          onTouchCancel={() => resumeAutoScroll(1000)}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          className={`flex gap-6 overflow-x-auto pb-4 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {loopServices.map((service: ServiceItem, i: number) => (
            <div
              key={i}
              dir={isRtl ? "rtl" : "ltr"}
              className="shrink-0 w-[320px] md:w-[380px] lg:w-[440px] bg-card rounded-2xl border border-card-border overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="p-6 pb-4">
                <span className="text-primary text-xs md:text-sm font-bold tracking-widest uppercase">
                  {service.category}
                </span>
                <h3 className="font-bold text-text-main text-lg md:text-xl mt-2 leading-tight whitespace-pre-line">
                  {service.title}
                </h3>
              </div>
              <div className="relative h-[260px] md:h-[300px] mx-4 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-[#e8ddd4] to-[#d4c4b8] dark:from-[#2a2520] dark:to-[#1e1a16]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 group-hover:blur-sm transition-all duration-700"
                  sizes="(min-width: 1024px) 440px, (min-width: 768px) 380px, 320px"
                  draggable={false}
                  style={{ pointerEvents: "none" }}
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                  <p className="text-white text-lg md:text-xl lg:text-2xl leading-tight opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 mt-8">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center hover:bg-card transition-colors text-text-muted hover:text-text-main"
          aria-label={t.coreServices.prev}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="flex gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentPage ? "bg-text-main scale-110" : "bg-card-border"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center hover:bg-card transition-colors text-text-muted hover:text-text-main"
          aria-label={t.coreServices.next}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
