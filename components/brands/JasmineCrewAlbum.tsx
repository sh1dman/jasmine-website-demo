"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import type { PageFlip } from "page-flip";
import { useLanguage } from "@/i18n/LanguageContext";

const emptySubscribe = () => () => {};

type AlbumFilterKey = "all" | "weddings" | "engagements" | "portraits";

interface AlbumPhotoMeta {
  id: string;
  src: string;
  filterKey: Exclude<AlbumFilterKey, "all">;
  objectPosition?: string;
}

interface AlbumPhotoItem extends AlbumPhotoMeta {
  index: number;
  title: string;
  category: string;
  location: string;
}

/**
 * Jasmine Crew Album Photos
 * Replace or add photos in /public/brands/jasmine-crew/ to showcase new shoots.
 */
const albumPhotos: AlbumPhotoMeta[] = [
  {
    id: "garden-vows",
    src: "/brands/jasmine-crew-hero.jpg",
    filterKey: "weddings",
    objectPosition: "50% 50%",
  },
  {
    id: "sunlit-engagement",
    src: "/brands/jasmine-crew/couple-golden-hour.jpg",
    filterKey: "engagements",
    objectPosition: "50% 20%",
  },
  {
    id: "floral-aisle",
    src: "/brands/jasmine-crew/wedding-ceremony.jpg",
    filterKey: "weddings",
    objectPosition: "50% 50%",
  },
  {
    id: "bridal-details",
    src: "/brands/jasmine-crew/bridal-details.jpg",
    filterKey: "weddings",
    objectPosition: "50% 50%",
  },
  {
    id: "editorial-portrait",
    src: "/brands/jasmine-crew/editorial-portrait.jpg",
    filterKey: "portraits",
    objectPosition: "50% 18%",
  },
  {
    id: "evening-reception",
    src: "/brands/jasmine-crew/evening-reception.jpg",
    filterKey: "engagements",
    objectPosition: "50% 50%",
  },
];

const filterKeys: AlbumFilterKey[] = ["all", "weddings", "engagements", "portraits"];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default function JasmineCrewAlbum() {
  const { isRtl, t } = useLanguage();
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = mounted && resolvedTheme === "dark";

  const brandContent = t.brands.jasmineCrew;
  const common = t.brands.common;
  const album = brandContent.album;

  const [activeFilter, setActiveFilter] = useState<AlbumFilterKey>("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const bookHostRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<PageFlip | null>(null);

  const items: AlbumPhotoItem[] = useMemo(() => {
    return albumPhotos.map((photo, index) => {
      const translated = album.items[index] ?? {
        title: `Jasmine Crew #${index + 1}`,
        category: album.filters[photo.filterKey],
        location: "Sulaimani",
      };
      return {
        ...photo,
        index,
        title: translated.title,
        category: translated.category,
        location: translated.location,
      };
    });
  }, [album]);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return items;
    return items.filter((item) => item.filterKey === activeFilter);
  }, [items, activeFilter]);

  const spreads = useMemo(() => {
    const pairs: AlbumPhotoItem[][] = [];
    for (let i = 0; i < filteredItems.length; i += 2) {
      pairs.push(filteredItems.slice(i, i + 2));
    }
    return pairs;
  }, [filteredItems]);

  // Mount and manage StPageFlip (real curved-paper corner-peel book engine)
  useEffect(() => {
    const host = bookHostRef.current;
    if (!host || filteredItems.length === 0) return;

    let cancelled = false;
    let instance: PageFlip | null = null;

    const mountBook = async () => {
      const { PageFlip: PageFlipClass } = await import("page-flip");
      if (cancelled || !bookHostRef.current) return;

      // Clear any previous book DOM
      host.innerHTML = "";

      const bookEl = document.createElement("div");
      bookEl.className = "jasmine-flipbook";
      host.appendChild(bookEl);

      // Build soft-density paper pages (pad to even count for clean 2-page spreads)
      const totalPages =
        filteredItems.length % 2 === 0
          ? filteredItems.length
          : filteredItems.length + 1;

      const pageElements: HTMLElement[] = [];

      const pageBg = isDark
        ? "linear-gradient(180deg, #1b251f 0%, #141d18 100%)"
        : "linear-gradient(180deg, #FCF9F2 0%, #F5EFE3 100%)";
      const pageEyebrowColor = isDark ? "#86C89E" : "#2D5A3D";
      const pageTitleColor = isDark ? "#FAF0D7" : "#1b241e";
      const pageSubColor = isDark ? "#9eb3a5" : "#5d6b61";
      const pageBrandWatermark = isDark
        ? "rgba(250,240,215,0.55)"
        : "rgba(45,90,61,0.65)";
      const spineShadowColor = isDark
        ? "rgba(0,0,0,0.48)"
        : "rgba(20,30,22,0.14)";
      const spineShadowMid = isDark
        ? "rgba(0,0,0,0.18)"
        : "rgba(20,30,22,0.04)";

      for (let i = 0; i < totalPages; i++) {
        const photo = filteredItems[i];
        const pageNum = String(i + 1).padStart(2, "0");
        const isLeftPage = i % 2 === 0;

        const page = document.createElement("div");
        page.className = "jasmine-page";
        page.setAttribute("data-density", "soft");

        if (photo) {
          page.innerHTML = `
            <div
              dir="${isRtl ? "rtl" : "ltr"}"
              style="
                position:relative;
                width:100%;
                height:100%;
                background:${pageBg};
                padding:22px 24px 18px;
                display:flex;
                flex-direction:column;
                justify-content:space-between;
                box-sizing:border-box;
                user-select:none;
                overflow:hidden;
              "
            >
              <!-- Delicate spine curvature shading -->
              <div style="
                pointer-events:none;
                position:absolute;
                top:0;
                bottom:0;
                ${isLeftPage ? "right:0;" : "left:0;"}
                width:44px;
                z-index:2;
                background:linear-gradient(${isLeftPage ? "to left" : "to right"}, ${spineShadowColor}, ${spineShadowMid} 45%, transparent);
              "></div>

              <!-- Top Editorial Header -->
              <div style="
                position:relative;
                z-index:3;
                display:flex;
                align-items:center;
                justify-content:space-between;
                font-size:11px;
                font-weight:700;
                letter-spacing:0.14em;
                text-transform:uppercase;
                color:${pageEyebrowColor};
                margin-bottom:12px;
              ">
                <span>${escapeHtml(photo.category)}</span>
                <span dir="ltr">${escapeHtml(album.pageLabel)} ${pageNum}</span>
              </div>

              <!-- Fine-Art Matted Photo -->
              <div style="
                position:relative;
                z-index:3;
                flex:1;
                width:100%;
                border-radius:12px;
                overflow:hidden;
                background:#102116;
                box-shadow:0 8px 24px rgba(15,28,20,0.22);
              ">
                <img
                  src="${photo.src}"
                  alt="${escapeHtml(photo.title)}"
                  draggable="false"
                  style="
                    width:100%;
                    height:100%;
                    object-fit:cover;
                    object-position:${photo.objectPosition ?? "50% 50%"};
                    display:block;
                  "
                />
              </div>

              <!-- Caption Footer -->
              <div style="
                position:relative;
                z-index:3;
                margin-top:14px;
                display:flex;
                align-items:flex-end;
                justify-content:space-between;
                gap:10px;
              ">
                <div style="min-width:0;">
                  <div style="
                    font-weight:700;
                    font-size:15px;
                    color:${pageTitleColor};
                    white-space:nowrap;
                    overflow:hidden;
                    text-overflow:ellipsis;
                  ">${escapeHtml(photo.title)}</div>
                  <div style="
                    font-size:11px;
                    color:${pageSubColor};
                    margin-top:2px;
                  ">${escapeHtml(photo.location)}</div>
                </div>
                <span style="
                  font-size:10px;
                  font-weight:600;
                  letter-spacing:0.14em;
                  text-transform:uppercase;
                  color:${pageBrandWatermark};
                  flex-shrink:0;
                ">Jasmine Crew</span>
              </div>
            </div>
          `;
        } else {
          page.innerHTML = `
            <div
              dir="${isRtl ? "rtl" : "ltr"}"
              style="
                position:relative;
                width:100%;
                height:100%;
                background:${pageBg};
                padding:32px;
                display:flex;
                flex-direction:column;
                align-items:center;
                justify-content:center;
                text-align:center;
                box-sizing:border-box;
                user-select:none;
              "
            >
              <div style="
                width:64px;
                height:64px;
                border-radius:16px;
                background:rgba(45,90,61,0.18);
                border:1px solid rgba(134,200,158,0.28);
                display:flex;
                align-items:center;
                justify-content:center;
                margin-bottom:16px;
                font-weight:700;
                font-size:22px;
                color:${pageEyebrowColor};
              ">JC</div>
              <div style="font-weight:700;font-size:20px;color:${pageTitleColor};letter-spacing:0.08em;text-transform:uppercase;">
                Jasmine Crew
              </div>
              <div style="font-size:12px;color:${pageSubColor};margin-top:8px;max-width:240px;line-height:1.6;">
                ${escapeHtml(brandContent.badgeLabel)}
              </div>
            </div>
          `;
        }

        bookEl.appendChild(page);
        pageElements.push(page);
      }

      instance = new PageFlipClass(bookEl, {
        width: 560,
        height: 495,
        size: "stretch",
        minWidth: 270,
        maxWidth: 620,
        minHeight: 330,
        maxHeight: 540,
        drawShadow: true,
        maxShadowOpacity: 0.42,
        flippingTime: 1450,
        usePortrait: true,
        startPage: 0,
        autoSize: true,
        showCover: false,
        mobileScrollSupport: true,
        swipeDistance: 20,
        clickEventForward: false,
        useMouseEvents: true,
        showPageCorners: true,
        disableFlipByClick: false,
      });

      instance.loadFromHTML(pageElements);
      instance.on("flip", (e) => {
        const nextPage = typeof e.data === "number" ? e.data : 0;
        setCurrentPage(nextPage);
      });

      pageFlipRef.current = instance;
      setCurrentPage(0);
    };

    mountBook();

    return () => {
      cancelled = true;
      if (instance) {
        try {
          instance.destroy();
        } catch {
          // Ignore teardown race if already unmounted
        }
      }
      pageFlipRef.current = null;
      host.innerHTML = "";
    };
  }, [filteredItems, isRtl, isDark, album.pageLabel, brandContent.badgeLabel]);

  const handleNextPage = useCallback(() => {
    const pf = pageFlipRef.current;
    if (!pf) return;
    const total = pf.getPageCount();
    const current = pf.getCurrentPageIndex();
    if (current + 2 >= total) {
      pf.flip(0, "bottom");
    } else {
      pf.flipNext("bottom");
    }
  }, []);

  const handlePrevPage = useCallback(() => {
    const pf = pageFlipRef.current;
    if (!pf) return;
    const total = pf.getPageCount();
    const current = pf.getCurrentPageIndex();
    if (current <= 0) {
      pf.flip(Math.max(0, total - 2), "bottom");
    } else {
      pf.flipPrev("bottom");
    }
  }, []);

  const handleJumpToSpread = useCallback((spreadIdx: number) => {
    const pf = pageFlipRef.current;
    if (!pf) return;
    pf.flip(spreadIdx * 2, "bottom");
  }, []);

  // Automatic smooth page-turn loop (pauses only while user is actively dragging or in lightbox)
  useEffect(() => {
    if (isPaused || lightboxIndex !== null || filteredItems.length <= 1) return;
    const timer = setTimeout(() => {
      handleNextPage();
    }, 3800);
    return () => clearTimeout(timer);
  }, [isPaused, lightboxIndex, filteredItems.length, currentPage, handleNextPage]);

  const closeLightbox = () => setLightboxIndex(null);

  const showPrevLightbox = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const showNextLightbox = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          return isRtl
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : (prev + 1) % filteredItems.length;
        });
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          return isRtl
            ? (prev + 1) % filteredItems.length
            : (prev - 1 + filteredItems.length) % filteredItems.length;
        });
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length, isRtl]);

  const activeSpreadIdx = Math.floor(currentPage / 2);
  const activeAmbientPhoto =
    filteredItems[Math.min(currentPage, filteredItems.length - 1)]?.src ??
    "/brands/jasmine-crew-hero.jpg";

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="hero"
      className="relative w-full min-h-[700px] md:min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FBF7EE] via-[#FFFDF8] to-[#ECF3EE] dark:from-[#0e1a13] dark:via-[#13241a] dark:to-[#0a140e] text-[#173222] dark:text-[#FAF0D7] pt-24 sm:pt-28 md:pt-28 pb-6 md:pb-8 transition-colors duration-300"
    >
      {/* Preload all album images silently */}
      <div className="sr-only" aria-hidden="true">
        {albumPhotos.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.id} src={p.src} alt="" />
        ))}
      </div>

      {/* Dynamic Ambient Photo Backdrop — soft warm cream veil in Light Mode, deep forest pine in Dark Mode */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeAmbientPhoto}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: isDark ? 0.32 : 0.16, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={activeAmbientPhoto}
              alt=""
              fill
              priority
              className="object-cover blur-3xl saturate-125"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Light/Dark Jasmine Crew Brand Scrims (keeps JasmineLogo 100% legible in both themes) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBF7EE]/92 via-[#FFFDF8]/72 to-[#EEF4EF]/94 dark:from-[#0b1610]/90 dark:via-[#102419]/65 dark:to-[#09120d]/95" />
        <div className="absolute top-[14%] start-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#2D5A3D]/10 dark:bg-[#FAF0D7]/10 blur-[140px]" />
        <div className="absolute -bottom-28 end-10 w-[440px] h-[440px] rounded-full bg-[#2D5A3D]/14 dark:bg-[#2D5A3D]/35 blur-[130px]" />
      </div>

      {/* Top Editorial Brand Header + Filter Pills */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brands/jasmine_crew.jpg"
              alt={brandContent.name}
              width={48}
              height={48}
              className="w-11 h-11 md:w-12 md:h-12 rounded-xl object-cover border border-[#2D5A3D]/25 dark:border-[#FAF0D7]/25 shadow-md shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] md:text-xs font-bold tracking-widest uppercase text-[#2D5A3D] dark:text-[#86C89E]">
                  {brandContent.eyebrow}
                </span>
                <span className="text-[#2D5A3D]/35 dark:text-[#FAF0D7]/30">·</span>
                <span className="text-[11px] md:text-xs font-medium tracking-widest uppercase text-[#2D5A3D]/75 dark:text-[#FAF0D7]/75">
                  {album.title}
                </span>
              </div>
              <h1 className="font-serif text-[2.25rem] sm:text-[2.85rem] md:text-[3.5rem] leading-[0.95] tracking-wide text-[#173222] dark:text-[#FAF0D7] uppercase mt-0.5">
                {brandContent.name}
              </h1>
            </div>
          </div>

          {/* Sleek Jasmine Crew Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {filterKeys.map((key) => {
              const isSelected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveFilter(key);
                    setCurrentPage(0);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer border backdrop-blur-md ${
                    isSelected
                      ? "bg-[#2D5A3D] border-[#2D5A3D] text-[#FAF0D7] dark:bg-[#FAF0D7] dark:border-[#FAF0D7] dark:text-[#173222] shadow-md shadow-[#2D5A3D]/20 dark:shadow-black/25"
                      : "bg-white/75 border-[#2D5A3D]/20 text-[#2D5A3D] hover:bg-[#2D5A3D]/10 dark:bg-white/8 dark:border-white/15 dark:text-[#FAF0D7]/80 dark:hover:bg-white/15 dark:hover:text-[#FAF0D7]"
                  }`}
                >
                  {album.filters[key]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* CENTERPIECE: REAL CURVED-PAPER CORNER-PEEL WEDDING BOOK           */}
      {/* ================================================================= */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 my-4 md:my-5 flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-[1160px] mx-auto">
          {/* Floating Cinematic Prev / Next Page-Curl Buttons */}
          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPage}
                aria-label={album.prevPage}
                className="hidden md:flex absolute -start-5 lg:-start-7 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/90 hover:bg-[#2D5A3D] text-[#2D5A3D] hover:text-[#FAF0D7] border border-[#2D5A3D]/25 dark:bg-[#173222]/85 dark:hover:bg-[#FAF0D7] dark:text-[#FAF0D7] dark:hover:text-[#173222] dark:border-[#FAF0D7]/25 backdrop-blur-md items-center justify-center shadow-xl transition-all duration-300 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rtl:rotate-180"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNextPage}
                aria-label={album.nextPage}
                className="hidden md:flex absolute -end-5 lg:-end-7 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/90 hover:bg-[#2D5A3D] text-[#2D5A3D] hover:text-[#FAF0D7] border border-[#2D5A3D]/25 dark:bg-[#173222]/85 dark:hover:bg-[#FAF0D7] dark:text-[#FAF0D7] dark:hover:text-[#173222] dark:border-[#FAF0D7]/25 backdrop-blur-md items-center justify-center shadow-xl transition-all duration-300 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rtl:rotate-180"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}

          {/* Sleek Thin Forest-Green Linen Hardcover Binding with Realistic Stacked Paper Edges */}
          <div
            onPointerDown={() => setIsPaused(true)}
            onPointerUp={() => setIsPaused(false)}
            onPointerCancel={() => setIsPaused(false)}
            className="relative rounded-[20px] p-1.5 sm:p-2 bg-gradient-to-br from-[#2D5A3D] via-[#22462f] to-[#152d1e] shadow-[0_28px_72px_-20px_rgba(23,50,34,0.35)] dark:shadow-[0_36px_90px_-20px_rgba(0,0,0,0.82)] border border-[#2D5A3D]/25 dark:border-[#FAF0D7]/15"
          >
            {/* Subtle stacked paper thickness on left & right edges */}
            <div className="relative rounded-[12px] px-1 bg-[repeating-linear-gradient(90deg,#e7dfd0_0px,#e7dfd0_1px,#faf6ee_1px,#faf6ee_3px)] dark:bg-[repeating-linear-gradient(90deg,#233028_0px,#233028_1px,#18221c_1px,#18221c_3px)] shadow-[0_6px_22px_rgba(0,0,0,0.3)]">
              {/* StPageFlip Mount Host — overflow visible so the curved paper corner lifts naturally past the page edge */}
              <div
                ref={bookHostRef}
                dir="ltr"
                className="w-full flex items-center justify-center overflow-visible"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Controls Bar + Fullscreen + GET IN TOUCH CTA */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Swipe / Corner-Peel Hint */}
          <div className="hidden md:inline-flex items-center gap-2 text-xs text-[#2D5A3D]/80 dark:text-[#FAF0D7]/75">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>{album.swipeHint}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>

          {/* Desktop Spread Pills */}
          <div className="hidden md:flex items-center gap-2" dir="ltr">
            {spreads.map((pair, idx) => {
              const startNum = String(idx * 2 + 1).padStart(2, "0");
              const endNum =
                pair.length > 1
                  ? `–${String(idx * 2 + pair.length).padStart(2, "0")}`
                  : "";
              const isCurrent = idx === activeSpreadIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpToSpread(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider transition-all duration-300 cursor-pointer border ${
                    isCurrent
                      ? "bg-[#2D5A3D] border-[#2D5A3D] text-[#FAF0D7] dark:bg-[#FAF0D7] dark:border-[#FAF0D7] dark:text-[#173222] shadow-md"
                      : "bg-white/75 border-[#2D5A3D]/20 text-[#2D5A3D] hover:bg-[#2D5A3D]/10 dark:bg-white/8 dark:border-white/15 dark:text-[#FAF0D7]/75 dark:hover:bg-white/15 dark:hover:text-[#FAF0D7]"
                  }`}
                >
                  {startNum}
                  {endNum}
                </button>
              );
            })}
          </div>

          {/* Mobile Arrows + Page Indicator */}
          <div className="flex md:hidden items-center justify-between w-full gap-3">
            <button
              type="button"
              onClick={handlePrevPage}
              aria-label={album.prevPage}
              className="w-10 h-10 rounded-full bg-white/80 border border-[#2D5A3D]/25 text-[#2D5A3D] dark:bg-white/10 dark:border-white/15 dark:text-[#FAF0D7] flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rtl:rotate-180"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <span dir="ltr" className="text-xs font-bold tracking-widest text-[#2D5A3D] dark:text-[#FAF0D7]">
              {String(Math.min(currentPage + 1, filteredItems.length)).padStart(2, "0")} /{" "}
              {String(filteredItems.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={handleNextPage}
              aria-label={album.nextPage}
              className="w-10 h-10 rounded-full bg-[#2D5A3D] text-[#FAF0D7] dark:bg-[#FAF0D7] dark:text-[#173222] flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rtl:rotate-180"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Fullscreen Button + GET IN TOUCH CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(Math.min(currentPage, filteredItems.length - 1))
              }
              aria-label={album.viewPhoto}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 hover:bg-[#2D5A3D]/10 border border-[#2D5A3D]/25 text-[#2D5A3D] dark:bg-white/10 dark:hover:bg-white/20 dark:border-white/15 dark:text-[#FAF0D7] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 3h6v6" />
                <path d="M9 21H3v-6" />
                <path d="m21 3-7 7" />
                <path d="m3 21 7-7" />
              </svg>
              <span>{album.viewPhoto}</span>
            </button>

            <Link
              href="#booking"
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#2D5A3D] text-[#2D5A3D] hover:bg-[#2D5A3D] hover:text-[#FAF0D7] dark:border-[#FAF0D7]/60 dark:text-[#FAF0D7] dark:hover:bg-[#FAF0D7] dark:hover:text-[#173222] text-xs font-bold tracking-widest uppercase transition-all duration-300"
            >
              {common.contactCta}
            </Link>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-8"
          >
            {/* Lightbox Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[1400px] mx-auto flex items-center justify-between gap-4 text-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  dir="ltr"
                  className="px-3 py-1 rounded-full bg-[#2D5A3D] text-[#FAF0D7] text-xs font-bold tracking-widest"
                >
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-sm sm:text-base text-white truncate">
                    {activePhoto.title}
                  </p>
                  <p className="text-xs text-white/65 truncate">
                    {activePhoto.category} · {activePhoto.location}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={album.close}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Lightbox Main Image & Nav */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1200px] mx-auto flex-1 my-4 flex items-center justify-center min-h-0"
            >
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevLightbox}
                  aria-label={album.prev}
                  className="absolute start-0 sm:start-2 z-20 w-11 h-11 rounded-full bg-black/55 hover:bg-[#2D5A3D] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rtl:rotate-180"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              )}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full max-h-[70vh] rounded-2xl overflow-hidden"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  priority
                  className="object-contain"
                  sizes="95vw"
                />
              </motion.div>

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNextLightbox}
                  aria-label={album.next}
                  className="absolute end-0 sm:end-2 z-20 w-11 h-11 rounded-full bg-black/55 hover:bg-[#2D5A3D] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rtl:rotate-180"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[900px] mx-auto flex items-center justify-center gap-2 overflow-x-auto py-1"
            >
              {filteredItems.map((thumb, idx) => {
                const isCurrent = idx === lightboxIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={thumb.title}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      isCurrent
                        ? "border-[#FAF0D7] scale-105 opacity-100"
                        : "border-transparent opacity-50 hover:opacity-85"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
