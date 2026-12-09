"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

type EventType =
  | "wedding"
  | "graduations"
  | "engagement"
  | "birthday"
  | "portrait"
  | "others";

const eventTypeKeys: EventType[] = [
  "wedding",
  "graduations",
  "engagement",
  "birthday",
  "portrait",
  "others",
];

const WEEKDAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDateIso(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS_EN[m - 1]?.slice(0, 3) ?? ""} ${y}`;
}

function CustomDatePicker({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (nextIso: string) => void;
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const todayIso = formatDateIso(today.getFullYear(), today.getMonth(), today.getDate());

  const calendarCells: (number | null)[] = [
    ...Array.from({ length: firstDayOfWeek }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div ref={containerRef} className="relative">
      {/* Hidden input to keep native form validation happy */}
      <input
        type="text"
        tabIndex={-1}
        required
        value={value}
        onChange={() => {}}
        className="sr-only"
        aria-hidden="true"
      />

      {/* Trigger Button matching Jasmine's thin-bordered inputs */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-5 py-4 rounded-xl border bg-card text-base md:text-lg outline-none transition-all font-sans flex items-center justify-between gap-3 cursor-pointer ${
          open
            ? "border-[#2D5A3D]/60 ring-2 ring-[#2D5A3D]/12"
            : "border-card-border/70 hover:border-[#2D5A3D]/40"
        }`}
      >
        <span
          dir={value ? "ltr" : undefined}
          className={value ? "text-text-main font-medium" : "text-text-muted/50"}
        >
          {value ? formatReadableDate(value) : placeholder}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#2D5A3D] dark:text-[#7CC494] shrink-0"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
          <line x1="16" x2="16" y1="2" y2="6" />
          <line x1="8" x2="8" y1="2" y2="6" />
          <line x1="3" x2="21" y1="10" y2="10" />
        </svg>
      </button>

      {/* Custom Jasmine Crew Calendar Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            dir="ltr"
            className="absolute start-0 mt-2.5 w-[310px] sm:w-[330px] rounded-2xl border border-[#2D5A3D]/25 dark:border-[#FAF0D7]/15 bg-card/98 dark:bg-[#142019]/98 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(23,50,34,0.32)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] p-4 z-50"
          >
            {/* Header: Month & Year + Prev/Next */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-card-border/70">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrev}
                aria-label="Previous month"
                className="w-8 h-8 rounded-full flex items-center justify-center text-text-main hover:bg-[#2D5A3D]/12 hover:text-[#2D5A3D] dark:hover:text-[#FAF0D7] transition-colors disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <span className="font-sans font-bold text-sm tracking-wide text-[#173222] dark:text-[#FAF0D7]">
                {MONTHS_EN[viewMonth]} {viewYear}
              </span>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="w-8 h-8 rounded-full flex items-center justify-center text-text-main hover:bg-[#2D5A3D]/12 hover:text-[#2D5A3D] dark:hover:text-[#FAF0D7] transition-colors cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* Weekday Names */}
            <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
              {WEEKDAYS_EN.map((dayName) => (
                <span
                  key={dayName}
                  className="text-[11px] font-bold tracking-wider uppercase text-[#2D5A3D]/70 dark:text-[#86C89E]/75 py-1"
                >
                  {dayName}
                </span>
              ))}
            </div>

            {/* Day Numbers Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="h-9" />;
                }
                const cellDate = new Date(viewYear, viewMonth, day);
                const iso = formatDateIso(viewYear, viewMonth, day);
                const isPast = cellDate < today;
                const isSelected = value === iso;
                const isToday = iso === todayIso;

                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={isPast}
                    onClick={() => {
                      onChange(iso);
                      setOpen(false);
                    }}
                    className={`h-9 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-center ${
                      isPast
                        ? "text-text-muted/30 cursor-not-allowed"
                        : isSelected
                          ? "bg-[#2D5A3D] text-[#FAF0D7] font-bold shadow-md shadow-[#2D5A3D]/30 cursor-pointer"
                          : isToday
                            ? "ring-1 ring-[#2D5A3D] text-[#2D5A3D] dark:text-[#86C89E] font-bold hover:bg-[#2D5A3D]/12 cursor-pointer"
                            : "text-text-main hover:bg-[#2D5A3D]/12 hover:text-[#2D5A3D] dark:hover:text-[#FAF0D7] cursor-pointer"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Footer Quick Actions */}
            <div className="mt-3 pt-3 border-t border-card-border/70 flex items-center justify-between text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-text-muted hover:text-text-main transition-colors cursor-pointer px-2 py-1"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewYear(today.getFullYear());
                  setViewMonth(today.getMonth());
                  onChange(todayIso);
                  setOpen(false);
                }}
                className="text-[#2D5A3D] dark:text-[#86C89E] hover:underline cursor-pointer px-2 py-1"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function JasmineCrewBooking() {
  const { t, lang } = useLanguage();
  const booking = t.brands.jasmineCrew.booking;
  const fmtNum = (n: number | string) =>
    lang === "ku"
      ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])
      : String(n);

  const [offerTab, setOfferTab] = useState<"wedding" | "graduations">("wedding");
  const [selectedOfferId, setSelectedOfferId] = useState<string>("wedding-15");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [eventType, setEventType] = useState<EventType>("wedding");
  const [eventDate, setEventDate] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedSummary, setSubmittedSummary] = useState<{
    eventLabel: string;
    date: string;
    phone: string;
    total: number;
  } | null>(null);

  const allOffers = booking.offers ?? [];
  const allAddons = booking.addons ?? [];
  const visibleOffers = allOffers.filter((o) => o.category === offerTab);
  const selectedOfferObj = allOffers.find((o) => o.id === selectedOfferId);
  const activeAddons =
    selectedOfferObj?.category === "wedding"
      ? allAddons.filter((a) => selectedAddonIds.includes(a.id))
      : [];
  const estimatedTotal =
    (selectedOfferObj?.price ?? 0) +
    activeAddons.reduce((sum, addon) => sum + addon.price, 0);

  useEffect(() => {
    if (status !== "success") return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStatus("idle");
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [status]);

  const handleSelectOffer = (offerId: string, offerEventType: string) => {
    setSelectedOfferId(offerId);
    if (offerEventType === "wedding" || offerEventType === "graduations") {
      setEventType(offerEventType);
      setOfferTab(offerEventType);
    }
    if (offerEventType !== "wedding") {
      setSelectedAddonIds([]);
    }
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventDate || !phone.trim()) return;

    setStatus("submitting");
    try {
      const eventLabel = booking.eventTypes[eventType];
      const offerTitle = selectedOfferObj
        ? `${selectedOfferObj.title} ($${selectedOfferObj.price})`
        : booking.noOfferSelected;
      const addonsText =
        activeAddons.length > 0
          ? activeAddons.map((a) => `${a.title} (+$${a.price})`).join(", ")
          : "None";

      const summaryMessage = [
        `Event Type: ${eventLabel}`,
        `Date of Event: ${eventDate}`,
        `Selected Package: ${offerTitle}`,
        activeAddons.length > 0 ? `Add-ons: ${addonsText}` : "",
        estimatedTotal > 0 ? `Estimated Total: $${estimatedTotal}` : "",
        `Phone: ${phone.trim()}`,
        note.trim() ? `Note: ${note.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "jasmine-crew-booking",
          name: "Jasmine Crew Booking Inquiry",
          organization: "Jasmine Crew",
          position: eventLabel,
          email: "booking@jasmine.krd",
          subject: `Jasmine Crew Booking — ${eventLabel} (${eventDate})`,
          phone: phone.trim(),
          message: summaryMessage,
          selectedOffer: selectedOfferObj
            ? {
                id: selectedOfferObj.id,
                category: selectedOfferObj.category,
                tag: selectedOfferObj.tag,
                title: selectedOfferObj.title,
                price: selectedOfferObj.price,
                duration: selectedOfferObj.duration,
                features: selectedOfferObj.features,
              }
            : null,
          selectedAddons: activeAddons,
          estimatedTotal,
          requirements: {
            eventType,
            eventLabel,
            eventDate,
            phone: phone.trim(),
            note: note.trim(),
          },
        }),
      });

      if (!res.ok) throw new Error("Failed");
      setSubmittedSummary({
        eventLabel,
        date: formatReadableDate(eventDate),
        phone: phone.trim(),
        total: estimatedTotal,
      });
      setEventDate("");
      setPhone("");
      setNote("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const closePopup = () => {
    setStatus("idle");
  };

  return (
    <section
      id="booking"
      className="py-10 md:py-16 bg-[#FAF7F0] dark:bg-[#0f1a14] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 space-y-10 md:space-y-14">
        {/* ============================================================ */}
        {/* 1. OFFERS CARDS (WEDDING & GRADUATION PACKAGES + ADD-ONS)    */}
        {/* ============================================================ */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-[#2D5A3D] dark:text-[#7CC494]">
                {booking.offersEyebrow}
              </span>
              <h2 className="font-sans font-bold text-2xl md:text-4xl text-text-main mt-2 tracking-tight uppercase">
                {booking.offersTitle}
              </h2>
              <p className="text-text-muted text-sm md:text-base mt-2.5 leading-relaxed">
                {booking.offersSubtitle}
              </p>
            </motion.div>

            {/* Category Tabs: Wedding Packages | Graduation Packages */}
            <div className="inline-flex items-center p-1.5 rounded-full bg-card border border-card-border/70 self-start lg:self-auto">
              {(["wedding", "graduations"] as const).map((tab) => {
                const isTabActive = offerTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setOfferTab(tab);
                      const firstInTab = booking.offers.find(
                        (o) => o.category === tab
                      );
                      if (firstInTab) {
                        setSelectedOfferId(firstInTab.id);
                        setEventType(tab);
                      }
                      if (tab !== "wedding") setSelectedAddonIds([]);
                    }}
                    className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                      isTabActive
                        ? "bg-[#2D5A3D] text-[#FAF0D7] shadow-sm"
                        : "text-text-muted hover:text-text-main"
                    }`}
                  >
                    {booking.tabs?.[tab] ??
                      (tab === "wedding" ? "Wedding Packages" : "Graduation Packages")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Package Cards Grid */}
          <div
            className={`grid grid-cols-1 gap-6 ${
              visibleOffers.length === 2
                ? "md:grid-cols-2 max-w-4xl"
                : "md:grid-cols-3"
            }`}
          >
            {visibleOffers.map((offer, idx) => {
              const isSelected = selectedOfferId === offer.id;
              const isPopular =
                offer.id === "wedding-15" || offer.id === "grad-cinema";

              return (
                <motion.button
                  key={offer.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => handleSelectOffer(offer.id, offer.eventType)}
                  className={`group relative text-start rounded-3xl p-6 md:p-8 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-br from-[#2D5A3D] via-[#234730] to-[#173222] border-[#2D5A3D] text-[#FAF0D7] shadow-2xl shadow-[#2D5A3D]/25 -translate-y-1"
                      : "bg-card border-card-border/70 hover:border-[#2D5A3D]/55 hover:shadow-xl text-text-main"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase ${
                          isSelected
                            ? "text-[#FAF0D7]/90"
                            : "text-[#2D5A3D] dark:text-[#7CC494]"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? "bg-[#FAF0D7]" : "bg-[#2D5A3D]"
                          }`}
                        />
                        {offer.tag}
                      </span>

                      {isPopular && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                            isSelected
                              ? "bg-[#FAF0D7] text-[#173222]"
                              : "bg-[#2D5A3D]/12 text-[#2D5A3D] dark:bg-[#2D5A3D]/35 dark:text-[#FAF0D7]"
                          }`}
                        >
                          {booking.popularBadge}
                        </span>
                      )}
                    </div>

                    {/* Price + Shoot Duration */}
                    <div className="flex items-baseline justify-between gap-3 mb-3">
                      <span
                        dir="ltr"
                        className={`font-serif text-4xl md:text-5xl tracking-wide leading-none ${
                          isSelected ? "text-[#FAF0D7]" : "text-[#2D5A3D] dark:text-[#FAF0D7]"
                        }`}
                      >
                        ${fmtNum(offer.price)}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                          isSelected
                            ? "bg-white/15 text-[#FAF0D7]"
                            : "bg-[#2D5A3D]/10 text-[#2D5A3D] dark:bg-white/10 dark:text-[#FAF0D7]/85"
                        }`}
                      >
                        {offer.duration}
                      </span>
                    </div>

                    <h3
                      className={`font-bold text-xl leading-snug mb-2 ${
                        isSelected ? "text-[#FAF0D7]" : "text-text-main"
                      }`}
                    >
                      {offer.title}
                    </h3>

                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isSelected ? "text-[#FAF0D7]/80" : "text-text-muted"
                      }`}
                    >
                      {offer.description}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {offer.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className={`flex items-start gap-2.5 text-xs md:text-sm ${
                            isSelected ? "text-[#FAF0D7]/90" : "text-text-main/90"
                          }`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`shrink-0 mt-0.5 ${
                              isSelected
                                ? "text-[#FAF0D7]"
                                : "text-[#2D5A3D] dark:text-[#7CC494]"
                            }`}
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`w-full py-2.5 px-4 rounded-full text-center text-xs font-bold tracking-widest uppercase transition-colors ${
                      isSelected
                        ? "bg-[#FAF0D7] text-[#173222]"
                        : "bg-[#2D5A3D]/10 text-[#2D5A3D] dark:bg-[#2D5A3D]/30 dark:text-[#FAF0D7] group-hover:bg-[#2D5A3D] group-hover:text-[#FAF0D7]"
                    }`}
                  >
                    {isSelected ? booking.selectedOffer : booking.selectOffer}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Optional Video Add-ons Strip (for Wedding Packages) */}
          {offerTab === "wedding" && (
            <div className="mt-6 rounded-2xl bg-card border border-card-border/70 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <p className="text-xs font-bold tracking-widest uppercase text-[#2D5A3D] dark:text-[#7CC494]">
                    {booking.addonsTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-text-muted mt-0.5">
                    {booking.addonsSubtitle}
                  </p>
                </div>
                {estimatedTotal > 0 && (
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2D5A3D]/10 dark:bg-[#2D5A3D]/35 self-start sm:self-auto">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#2D5A3D] dark:text-[#98CFA9]">
                      {booking.totalLabel}:
                    </span>
                    <span
                      dir="ltr"
                      className="text-sm font-bold text-[#2D5A3D] dark:text-[#FAF0D7]"
                    >
                      ${fmtNum(estimatedTotal)}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {allAddons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-start transition-all cursor-pointer ${
                        checked
                          ? "bg-[#2D5A3D] border-[#2D5A3D] text-[#FAF0D7] shadow-md shadow-[#2D5A3D]/20"
                          : "bg-background/60 border-card-border/70 text-text-main hover:border-[#2D5A3D]/45"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                            checked
                              ? "bg-[#FAF0D7] border-[#FAF0D7] text-[#173222]"
                              : "border-card-border bg-card"
                          }`}
                        >
                          {checked && (
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          )}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold truncate">
                          {addon.title}
                        </span>
                      </div>
                      <span
                        dir="ltr"
                        className={`text-xs sm:text-sm font-bold shrink-0 ${
                          checked
                            ? "text-[#FAF0D7]"
                            : "text-[#2D5A3D] dark:text-[#86C89E]"
                        }`}
                      >
                        +${fmtNum(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/* 2. QUICK BOOKING INQUIRY FORM (matches Jasmine ContactForm)  */}
        {/* ============================================================ */}
        <motion.div
          id="booking-form"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-4"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
              {/* Form Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
                <div>
                  <span className="text-xs font-bold tracking-widest uppercase text-[#2D5A3D] dark:text-[#7CC494]">
                    {booking.formEyebrow}
                  </span>
                  <h3 className="font-sans font-normal text-3xl md:text-4xl lg:text-5xl text-text-main mt-1 tracking-tight uppercase">
                    {booking.formTitle}
                  </h3>
                  <p className="text-text-muted text-sm md:text-base mt-2 max-w-xl">
                    {booking.formSubtitle}
                  </p>
                </div>

                {/* Selected Offer + Total Summary Pill */}
                <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-xl bg-card border border-card-border/70 shrink-0">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[#2D5A3D]/80 dark:text-[#98CFA9]">
                    {booking.selectedOfferLabel}:
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-text-main">
                    {selectedOfferObj
                      ? `${selectedOfferObj.title}${estimatedTotal > 0 ? ` · $${fmtNum(estimatedTotal)}` : ""}`
                      : booking.noOfferSelected}
                  </span>
                </div>
              </div>

              {/* Row 1: Event Type Dropdown + Date of Event + Phone Number */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="jc-event-type"
                    className="block text-sm md:text-base font-bold tracking-widest uppercase text-text-main mb-2"
                  >
                    {booking.eventTypeLabel}
                  </label>
                  <div className="relative">
                    <select
                      id="jc-event-type"
                      value={eventType}
                      onChange={(e) => {
                        const next = e.target.value as EventType;
                        setEventType(next);
                        if (next === "wedding" || next === "graduations") {
                          setOfferTab(next);
                          const firstMatch = booking.offers.find(
                            (o) => o.category === next
                          );
                          if (firstMatch) setSelectedOfferId(firstMatch.id);
                          if (next !== "wedding") setSelectedAddonIds([]);
                        } else {
                          setSelectedOfferId("");
                          setSelectedAddonIds([]);
                        }
                      }}
                      className="w-full px-5 py-4 pe-11 rounded-xl border border-card-border/70 bg-card text-text-main text-base md:text-lg outline-none focus:border-[#2D5A3D]/50 focus:ring-2 focus:ring-[#2D5A3D]/10 transition-all font-sans appearance-none cursor-pointer"
                    >
                      {eventTypeKeys.map((typeKey) => (
                        <option key={typeKey} value={typeKey}>
                          {booking.eventTypes[typeKey]}
                        </option>
                      ))}
                    </select>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-text-muted"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label className="block text-sm md:text-base font-bold tracking-widest uppercase text-text-main mb-2">
                    {booking.dateLabel}
                  </label>
                  <CustomDatePicker
                    value={eventDate}
                    onChange={setEventDate}
                    placeholder={booking.datePlaceholder}
                  />
                </div>

                <div>
                  <label
                    htmlFor="jc-phone"
                    className="block text-sm md:text-base font-bold tracking-widest uppercase text-text-main mb-2"
                  >
                    {booking.phoneLabel}
                  </label>
                  <input
                    id="jc-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={booking.phonePlaceholder}
                    className="w-full px-5 py-4 rounded-xl border border-card-border/70 bg-card text-text-main placeholder:text-text-muted/50 text-base md:text-lg outline-none focus:border-[#2D5A3D]/50 focus:ring-2 focus:ring-[#2D5A3D]/10 transition-all font-sans text-start"
                  />
                </div>
              </div>

              {/* Note / Requirements */}
              <div>
                <label
                  htmlFor="jc-note"
                  className="block text-sm md:text-base font-bold tracking-widest uppercase text-text-main mb-2"
                >
                  {booking.noteLabel}
                </label>
                <textarea
                  id="jc-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={booking.notePlaceholder}
                  className="w-full px-5 py-4 rounded-xl border border-card-border/70 bg-card text-text-main placeholder:text-text-muted/50 text-base md:text-lg outline-none focus:border-[#2D5A3D]/50 focus:ring-2 focus:ring-[#2D5A3D]/10 transition-all font-sans resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-sm font-medium text-red-600 dark:text-red-400">
                  {booking.error}
                </p>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#2D5A3D] hover:bg-[#22462f] text-[#FAF0D7] text-sm font-bold tracking-widest uppercase transition-all duration-300 disabled:opacity-60 cursor-pointer shrink-0"
                >
                  <span>
                    {status === "submitting"
                      ? booking.submitting
                      : booking.submitButton}
                  </span>
                </button>
              </div>
            </form>
        </motion.div>
      </div>

      {/* Minimal Editorial Confirmation Popup Modal */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closePopup}
            className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-md flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[420px] rounded-3xl bg-[#FCF9F2] dark:bg-[#141f18] border border-[#2D5A3D]/15 dark:border-[#FAF0D7]/12 shadow-[0_28px_80px_-20px_rgba(12,28,18,0.45)] p-8 sm:p-10 text-center"
            >
              {/* Subtle Close Icon */}
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close"
                className="absolute top-5 end-5 w-8 h-8 rounded-full flex items-center justify-center text-[#2D5A3D]/55 hover:text-[#2D5A3D] hover:bg-[#2D5A3D]/8 dark:text-[#FAF0D7]/55 dark:hover:text-[#FAF0D7] dark:hover:bg-white/10 transition-colors cursor-pointer"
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
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>

              {/* Delicate Checkmark Emblem */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.08, type: "spring", stiffness: 260, damping: 22 }}
                className="w-14 h-14 mx-auto rounded-full bg-[#2D5A3D]/10 dark:bg-[#2D5A3D]/35 text-[#2D5A3D] dark:text-[#FAF0D7] flex items-center justify-center mb-5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </motion.div>

              <p className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#2D5A3D]/70 dark:text-[#86C89E]/80">
                JASMINE CREW
              </p>

              <h3 className="font-sans font-semibold text-2xl text-[#173222] dark:text-[#FAF0D7] mt-1.5 tracking-tight">
                {booking.successTitle}
              </h3>

              <p className="text-[#4c5b51] dark:text-[#b9cabf] text-sm leading-relaxed mt-3 max-w-[320px] mx-auto text-balance">
                {booking.successBody}
              </p>

              {submittedSummary && (
                <div className="mt-7 pt-5 pb-5 border-y border-[#2D5A3D]/12 dark:border-[#FAF0D7]/10 grid grid-cols-3 gap-3 text-center">
                  <div className="min-w-0">
                    <span className="block text-[9px] font-semibold tracking-widest uppercase text-[#2D5A3D]/60 dark:text-[#86C89E]/70">
                      {booking.eventTypeLabel}
                    </span>
                    <span className="block text-xs font-semibold text-[#173222] dark:text-[#FAF0D7] mt-1 truncate">
                      {submittedSummary.eventLabel}
                    </span>
                  </div>
                  <div className="min-w-0 border-x border-[#2D5A3D]/12 dark:border-[#FAF0D7]/10 px-1.5">
                    <span className="block text-[9px] font-semibold tracking-widest uppercase text-[#2D5A3D]/60 dark:text-[#86C89E]/70">
                      {booking.dateLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="block text-xs font-semibold text-[#173222] dark:text-[#FAF0D7] mt-1 truncate"
                    >
                      {submittedSummary.date}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[9px] font-semibold tracking-widest uppercase text-[#2D5A3D]/60 dark:text-[#86C89E]/70">
                      {booking.phoneLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="block text-xs font-semibold text-[#173222] dark:text-[#FAF0D7] mt-1 truncate"
                    >
                      {submittedSummary.phone}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={closePopup}
                className="mt-7 w-full py-3.5 rounded-full bg-[#2D5A3D] hover:bg-[#22462f] text-[#FAF0D7] text-xs font-semibold tracking-[0.2em] uppercase transition-all cursor-pointer"
              >
                {booking.sendAnother}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
