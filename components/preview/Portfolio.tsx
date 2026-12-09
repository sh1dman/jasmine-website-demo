"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const defaultPortfolioImages = [
  { src: "/preview/car-hero.png", alt: "Automotive showcase front view" },
  { src: "/preview/car-rear.png", alt: "Automotive showcase rear view" },
  { src: "/preview/car-side.png", alt: "Automotive showcase side view" },
  { src: "/preview/car-hero.png", alt: "Automotive campaign 1" },
  { src: "/preview/car-rear.png", alt: "Automotive campaign 2" },
  { src: "/preview/car-side.png", alt: "Automotive campaign 3" },
  { src: "/preview/car-hero.png", alt: "Automotive campaign 4" },
  { src: "/preview/car-rear.png", alt: "Automotive campaign 5" },
  { src: "/preview/car-side.png", alt: "Automotive campaign 6" },
];

interface PortfolioImage {
  src: string;
  alt: string;
}

interface PortfolioData {
  images?: PortfolioImage[];
}

export default function Portfolio({ data }: { data?: PortfolioData }) {
  const { isRtl, t } = useLanguage();
  const displayImages: PortfolioImage[] = data?.images || defaultPortfolioImages;
  const loopImages = [...displayImages, ...displayImages];

  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStateRef = useRef<{ isDown: boolean; startX: number; startScrollLeft: number }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const totalDots = Math.ceil(displayImages.length / 2);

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

  // Auto-swipe continuously left-to-right (cards move right)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // Start at the midpoint so scrolling left-to-right (decreasing scrollLeft) loops seamlessly
    const initHalf = el.scrollWidth / 2;
    if (initHalf > 0 && el.scrollLeft === 0) {
      el.scrollLeft = initHalf;
    }

    let rafId: number;
    let lastTime = performance.now();
    const pixelsPerSecond = 48;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !dragStateRef.current.isDown) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft -= pixelsPerSecond * dt;
          if (el.scrollLeft <= 0) {
            el.scrollLeft += halfWidth;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [displayImages.length]);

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
    const scrollAmount = direction === "left" ? -600 : 600;
    scrollRef.current.scrollBy({ left: isRtl ? -scrollAmount : scrollAmount, behavior: "smooth" });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth } = scrollRef.current;
    const halfWidth = scrollWidth / 2;
    if (halfWidth <= 0) return;
    const normalized = ((scrollLeft % halfWidth) + halfWidth) % halfWidth;
    const page = Math.floor((normalized / halfWidth) * totalDots) % totalDots;
    setCurrentPage(page);
  };

  return (
    <section id="portfolio" className="py-8 md:py-12 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-text-main mb-10 tracking-tight uppercase"
        >
          {t.portfolio.title}
        </motion.h2>
      </div>

      {/* Image Carousel — auto-swipes left to right */}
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
        className={`flex gap-4 overflow-x-auto pb-4 select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {loopImages.map((img: PortfolioImage, i: number) => (
          <div
            key={i}
            className="shrink-0 w-[90vw] sm:w-[78vw] md:w-[64vw] lg:w-[48vw] aspect-[16/10] relative rounded-2xl overflow-hidden select-none"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#e8ddd4] to-[#d4c4b8] dark:from-[#2a2520] dark:to-[#1e1a16]" />
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 90vw, (max-width: 768px) 78vw, (max-width: 1024px) 64vw, 48vw"
              draggable={false}
              style={{ pointerEvents: "none" }}
            />
          </div>
        ))}
      </div>

      {/* Pagination + OUR WORKS button */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center hover:bg-card transition-colors text-text-muted hover:text-text-main"
            aria-label={t.portfolio.prev}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalDots }).map((_, i) => (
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
            aria-label={t.portfolio.next}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* OUR WORKS button */}
          <a
            href="https://www.behance.net/jasminekrdd"
            target="_blank"
            rel="noreferrer"
            className="sm:ms-4 px-5 py-2 md:px-6 md:py-2.5 rounded-full border border-card-border text-sm md:text-lg font-normal text-text-main hover:bg-card transition-colors tracking-widest"
          >
            {t.portfolio.ourWorks}
          </a>
        </div>
      </div>
    </section>
  );
}
