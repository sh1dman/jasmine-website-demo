"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import JasmineLogo from "@/components/ui/JasmineLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useLanguage, type Language } from "@/i18n/LanguageContext";

const languages: { code: Language; label: string; short: string }[] = [
  { code: "en", label: "English", short: "En" },
  { code: "ku", label: "کوردی", short: "کوردی" },
  { code: "ar", label: "العربية", short: "عربي" },
];

interface SubBrand {
  name: string;
  href: string;
  logo: string;
  initials: string;
  accent: string;
  type: "internal" | "website";
}

const subBrands: SubBrand[] = [
  {
    name: "Pi Power",
    href: "/brands/pi-power",
    logo: "/brands/pi_power.jpg",
    initials: "PP",
    accent: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    type: "internal",
  },
  {
    name: "Jasmine Crew",
    href: "/brands/jasmine-crew",
    logo: "/brands/jasmine_crew.jpg",
    initials: "JC",
    accent: "bg-primary/15 text-primary",
    type: "internal",
  },
  {
    name: "Wilz AI",
    href: "/brands/wilz-ai",
    logo: "/brands/wilz-ai.svg",
    initials: "W",
    accent: "bg-[#2E3192]/15 text-[#2E3192] dark:text-[#8E92F5]",
    type: "internal",
  },
  {
    name: "Easy AI",
    href: "/brands/easy-ai",
    logo: "/brands/easy-ai.svg",
    initials: "E",
    accent: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
    type: "internal",
  },
  {
    name: "Lucid AI",
    href: "/brands/lucid-ai",
    logo: "/brands/lucid-ai.svg",
    initials: "L+",
    accent: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
    type: "internal",
  },
];

function BrandLinkIcon({ type }: { type: "internal" | "website" }) {
  if (type === "internal") {
    return (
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
        className="shrink-0 text-text-muted group-hover/brand:text-primary transition-colors"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-text-muted group-hover/brand:text-primary transition-colors"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export default function PreviewNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [brandsMenuOpen, setBrandsMenuOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const brandsMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  // Absolute hrefs so the section links also work from sub-pages like /career.
  const navLinks = [
    { key: "home", label: t.nav.home, href: "/#hero" },
    { key: "services", label: t.nav.services, href: "/#services" },
    { key: "about", label: t.nav.about, href: "/#about" },
    { key: "careers", label: t.nav.careers, href: "/career" },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (brandsMenuRef.current && !brandsMenuRef.current.contains(e.target as Node)) {
        setBrandsMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangMenuOpen(false);
        setBrandsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 left-0 right-0 z-50 w-full pt-4"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative h-10 md:h-12 w-auto shrink-0 flex items-center">
          <JasmineLogo className="h-full w-auto" />
        </Link>

        {/* Center Nav — Frosted Glass Pill (backdrop-blur on a sibling layer so child dropdowns also blur cleanly) */}
        <nav className="relative hidden md:flex items-center gap-1 rounded-full px-2 py-1.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-white/35 dark:bg-black/35 backdrop-blur-xl backdrop-saturate-150 border border-black/10 dark:border-white/15 ring-1 ring-inset ring-white/60 dark:ring-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.09),inset_0_1px_1px_rgba(255,255,255,0.75)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]"
          />
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`relative z-10 px-5 py-1.5 text-sm font-medium transition-colors rounded-full hover:bg-primary/5 hover:text-primary ${
                pathname === link.href ? "text-primary" : "text-text-main"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Our Brands Dropdown */}
          <div className="relative z-10" ref={brandsMenuRef}>
            <button
              type="button"
              onClick={() => setBrandsMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={brandsMenuOpen}
              className={`flex items-center gap-1.5 px-5 py-1.5 text-sm font-medium transition-colors rounded-full hover:bg-primary/5 hover:text-primary cursor-pointer ${
                brandsMenuOpen ? "text-primary bg-primary/5" : "text-text-main"
              }`}
            >
              <span>{t.nav.subBrands}</span>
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
                className={`transition-transform duration-200 ${brandsMenuOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <AnimatePresence>
              {brandsMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  role="menu"
                  dir="ltr"
                  className="brand-dropdown-ltr absolute end-0 mt-3 w-56 rounded-2xl border border-white/45 dark:border-white/15 bg-white/50 dark:bg-black/50 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] p-1.5 z-50"
                >
                  {subBrands.map((brand) =>
                    brand.type === "internal" ? (
                      <Link
                        key={brand.name}
                        href={brand.href}
                        role="menuitem"
                        onClick={() => setBrandsMenuOpen(false)}
                        className="group/brand flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        <span className="truncate">{brand.name}</span>
                        <BrandLinkIcon type={brand.type} />
                      </Link>
                    ) : (
                      <a
                        key={brand.name}
                        href={brand.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setBrandsMenuOpen(false)}
                        className="group/brand flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        <span className="truncate">{brand.name}</span>
                        <BrandLinkIcon type={brand.type} />
                      </a>
                    )
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right — Language Selector, Theme Toggle & Hamburger */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Language Dropdown (Desktop & Mobile) */}
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={t.nav.language}
              className="flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1.5 rounded-full border border-black/10 dark:border-white/15 ring-1 ring-inset ring-white/60 dark:ring-white/10 bg-white/35 dark:bg-black/35 hover:bg-white/50 dark:hover:bg-black/50 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_24px_rgba(0,0,0,0.09),inset_0_1px_1px_rgba(255,255,255,0.75)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all text-xs md:text-sm font-medium text-text-main cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                <path d="M2 12h20"/>
              </svg>
              <span>{currentLangObj.short}</span>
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
                className={`transition-transform duration-200 ${langMenuOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  role="listbox"
                  className="absolute end-0 mt-2 w-40 rounded-xl border border-white/45 dark:border-white/15 bg-white/50 dark:bg-black/50 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] p-1.5 z-50"
                >
                  {languages.map((option) => {
                    const active = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setLang(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-text-main hover:bg-primary/5 hover:text-primary"
                        }`}
                      >
                        <span>{option.label}</span>
                        {active && (
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden flex items-center justify-center p-2 rounded-full border border-black/10 dark:border-white/15 ring-1 ring-inset ring-white/60 dark:ring-white/10 bg-white/35 dark:bg-black/35 hover:bg-white/50 dark:hover:bg-black/50 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_24px_rgba(0,0,0,0.09),inset_0_1px_1px_rgba(255,255,255,0.75)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all text-text-main"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[calc(100%-1rem)] left-0 right-0 mx-6 p-4 rounded-2xl border border-white/45 dark:border-white/15 bg-white/35 dark:bg-black/40 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_20px_50px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.45)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.12)] flex flex-col gap-4"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-primary/5 hover:text-primary ${
                    pathname === link.href ? "text-primary" : "text-text-main"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Our Brands Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileBrandsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-text-main rounded-lg hover:bg-primary/5 hover:text-primary transition-colors"
                >
                  <span>{t.nav.subBrands}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-200 ${mobileBrandsOpen ? "rotate-180" : ""}`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <AnimatePresence initial={false}>
                  {mobileBrandsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      dir="ltr"
                      className="brand-dropdown-ltr overflow-hidden ps-3 mt-1 flex flex-col gap-1"
                    >
                      {subBrands.map((brand) =>
                        brand.type === "internal" ? (
                          <Link
                            key={brand.name}
                            href={brand.href}
                            onClick={() => setIsOpen(false)}
                            className="group/brand flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm font-medium text-text-main hover:bg-primary/5 hover:text-primary transition-colors"
                          >
                            <span className="truncate">{brand.name}</span>
                            <BrandLinkIcon type={brand.type} />
                          </Link>
                        ) : (
                          <a
                            key={brand.name}
                            href={brand.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className="group/brand flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm font-medium text-text-main hover:bg-primary/5 hover:text-primary transition-colors"
                          >
                            <span className="truncate">{brand.name}</span>
                            <BrandLinkIcon type={brand.type} />
                          </a>
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
            <div className="h-[1px] w-full bg-white/35 dark:bg-white/15" />
            <div className="flex items-center gap-2 px-2">
              {languages.map((option) => {
                const active = option.code === lang;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => {
                      setLang(option.code);
                      setIsOpen(false);
                    }}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors border backdrop-blur-md ${
                      active
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-white/40 dark:border-white/15 bg-white/20 dark:bg-white/5 text-text-main hover:bg-white/35 dark:hover:bg-white/10"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
