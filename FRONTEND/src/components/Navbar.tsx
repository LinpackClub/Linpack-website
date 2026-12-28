"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE } from "@/data/club";
import { useTheme } from "@/components/prix/ThemeProvider";

const PILL_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Tracks", href: "/#tracks" },
  { label: "Events", href: "/#events" },
  { label: "Ask", href: "/#ask" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "Resources", href: "/resources" },
];

/**
 * Floating glass navbar that follows the page theme; lime is reserved for the CTA and active marker.
 * On the homepage the highlight tracks the section being read.
 */
export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [compact, setCompact] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setSection(null);
    if (pathname !== "/") return;
    // Zero-height line at 45% of the viewport: a section is active while it crosses it
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setSection((prev) => (isIntersecting ? target.id : prev === target.id ? null : prev))
        ),
      { rootMargin: "-45% 0px -55% 0px" }
    );
    PILL_LINKS.forEach(({ href }) => {
      const el = href.startsWith("/#") && document.getElementById(href.slice(2));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? section === href.slice(2) : pathname === href;

  return (
    <>
      <header className="sticky top-0 z-50 w-full pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`wrap pointer-events-auto flex items-center justify-between rounded-full pl-3 pr-2.5 sm:pl-4 shadow-[0_10px_30px_rgba(24,14,30,0.12)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
            compact ? "h-[56px]" : "h-[64px]"
          }`}
          style={{
            background: "var(--nav-bg)",
            border: "1px solid var(--line-strong)",
            color: "var(--ink)",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2.5 pl-1.5 pr-2 whitespace-nowrap"
            style={{ color: "var(--ink)" }}
          >
            <img src={SITE.logo} alt="LINPACK Club" className="h-7 w-7 object-contain" />
            <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">
              LINPACK
            </span>
          </Link>

          {/* Center links with sliding pill runner */}
          <nav
            className="relative hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {PILL_LINKS.map((item, idx) => {
              const active = isActive(item.href);
              const isHighlighted = hoveredIdx === idx || (hoveredIdx === null && active);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? (item.href.startsWith("/#") ? "location" : "page") : undefined}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="font-display relative rounded-full px-3 xl:px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors"
                  style={{
                    color: isHighlighted || active ? "var(--ink)" : "var(--soft)",
                  }}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-runner"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ background: "var(--nav-runner)" }}
                    />
                  )}
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[3px] left-1/2 h-[3px] w-3.5 -translate-x-1/2 rounded-full"
                      style={{ background: "var(--nav-marker)" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions + Sun/Moon Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 hover:-rotate-12"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink)",
              }}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={SITE.joinFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display hidden sm:inline-flex h-10 items-center rounded-full bg-[#d9f747] px-5 text-[14px] font-semibold tracking-[-0.015em] text-[#14120c] transition-all hover:bg-[#e7ff66] active:scale-[0.97] whitespace-nowrap"
            >
              Join club
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink)",
              }}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[84px] z-40 rounded-[28px] border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.25)] lg:hidden"
            style={{
              background: "var(--card)",
              borderColor: "var(--line-strong)",
              color: "var(--ink)",
            }}
          >
            <nav className="flex flex-col">
              {[
                ...PILL_LINKS,
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? (item.href.startsWith("/#") ? "location" : "page") : undefined}
                  className="font-display border-b py-3 text-lg font-medium last:border-b-0"
                  style={{ borderColor: "var(--line)", color: "var(--ink)" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <a
              href={SITE.joinFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-4 flex w-full items-center justify-center rounded-full bg-[#d9f747] py-3 text-sm font-semibold text-[#14120c]"
            >
              Join LINPACK Club
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
