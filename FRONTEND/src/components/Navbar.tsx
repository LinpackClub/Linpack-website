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
];

/**
 * Prix floating pill navbar with signature polarity flip:
 * - Light mode: dark charcoal pill with #d9f747 accent dot
 * - Dark mode: electric chartreuse #d9f747 pill with #14120c ink!
 * Includes working Sun/Moon theme toggle persisted in localStorage.
 */
export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [compact, setCompact] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`wrap pointer-events-auto flex items-center justify-between rounded-[50px] px-3 sm:px-5 shadow-[0_14px_34px_rgba(24,14,30,0.22)] transition-all duration-300 ${
            compact ? "h-[58px]" : "h-[66px]"
          }`}
          style={{
            background: "var(--nav-bg)",
            border: "1px solid var(--nav-border)",
            color: "var(--nav-text)",
            backdropFilter: "blur(14px)",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-2.5 pl-1.5 pr-2 whitespace-nowrap"
            style={{ color: "var(--nav-text)" }}
          >
            <img src={SITE.logo} alt="LINPACK Club" className="h-7 w-7 object-contain" />
            <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">
              LINPACK
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: theme === "dark" ? "#14120c" : "#d9f747" }}
            />
          </Link>

          {/* Center links with sliding pill runner */}
          <nav
            className="relative hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {PILL_LINKS.map((item, idx) => {
              const active = !item.href.startsWith("/#") && pathname === item.href;
              const isHighlighted = hoveredIdx === idx || (hoveredIdx === null && active);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className="relative rounded-[30px] px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors"
                  style={{
                    color: isHighlighted ? "var(--nav-link-hover)" : "var(--nav-link)",
                  }}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-runner"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-[30px]"
                      style={{ background: "var(--nav-runner)" }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions + Sun/Moon Theme Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/resources"
              className="hidden xl:inline-flex items-center rounded-[30px] px-3 py-1.5 text-[13px] font-medium transition-colors"
              style={{ color: "var(--nav-link)" }}
            >
              Resources
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300 hover:-rotate-12"
              style={{
                borderColor: theme === "dark" ? "rgba(20,18,12,0.22)" : "rgba(255,255,255,0.18)",
                background: theme === "dark" ? "rgba(20,18,12,0.08)" : "rgba(255,255,255,0.07)",
                color: "var(--nav-text)",
              }}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={SITE.joinFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center rounded-[24px] px-5 py-2 text-[14px] font-semibold tracking-[-0.015em] transition-transform active:scale-[0.97] whitespace-nowrap"
              style={{
                background: "var(--nav-cta-bg)",
                color: "var(--nav-cta-ink)",
              }}
            >
              Join club
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border"
              style={{
                borderColor: theme === "dark" ? "rgba(20,18,12,0.25)" : "rgba(255,255,255,0.18)",
                color: "var(--nav-text)",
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
            className="fixed inset-x-4 top-[84px] z-40 rounded-2xl border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.25)] lg:hidden"
            style={{
              background: "var(--card)",
              borderColor: "var(--line-strong)",
              color: "var(--ink)",
            }}
          >
            <nav className="flex flex-col">
              {[
                ...PILL_LINKS,
                { label: "Resources", href: "/resources" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b py-3.5 text-lg font-medium last:border-b-0"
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
              className="mt-4 flex w-full items-center justify-center rounded-full bg-[#d9f747] py-3 text-sm font-semibold text-[#14120c]"
            >
              Join LINPACK Club
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
