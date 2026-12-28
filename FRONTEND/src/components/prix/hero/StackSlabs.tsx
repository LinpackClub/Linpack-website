"use client";

import { SITE } from "@/data/club";

interface StackSlabsProps {
  paused: boolean;
  isDark: boolean;
}

export function StackSlabs({ paused, isDark }: StackSlabsProps) {
  return (
    <>
      <ellipse cx="410" cy="396" rx="168" ry="86" fill="url(#stackFloorShadow)" />

      {/* TIER 3: Bottom metallic base slab */}
      <g transform="translate(410, 326)">
        <g transform="translate(0, 22)">
          <g transform="scale(1, 0.577) rotate(45)">
            <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#baseLeft)" stroke={isDark ? "rgba(255,255,255,0.12)" : "#b2a9c2"} strokeWidth="1.5" />
          </g>
        </g>
        <g transform="scale(1, 0.577) rotate(45)">
          <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#baseTop)" stroke={isDark ? "rgba(255,255,255,0.22)" : "#ffffff"} strokeWidth="2" />
          <rect x="-78" y="-78" width="156" height="156" rx="22" fill={isDark ? "#14121d" : "#e9e5f0"} stroke={isDark ? "rgba(255,255,255,0.12)" : "#c9c1d6"} strokeWidth="1.4" />
        </g>
        <line x1="20" y1="68" x2="72" y2="38" stroke="#3a2a42" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Vertical glowing cooling ribs */}
      <g opacity="0.4">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`brib-${i}`} x1={328 + i * 12} y1={290} x2={328 + i * 12} y2={330} stroke={isDark ? "#d9f747" : "#9ca3af"} strokeWidth="1.2" />
        ))}
      </g>

      {/* TIER 2: Frosted glass middle slab */}
      <g transform="translate(410, 268)">
        <g transform="translate(0, 16)">
          <g transform="scale(1, 0.577) rotate(45)">
            <rect x="-100" y="-100" width="200" height="200" rx="34" fill={isDark ? "#232030" : "#e2dde9"} fillOpacity="0.9" stroke={isDark ? "rgba(217,247,71,0.22)" : "#d5cde0"} strokeWidth="1.5" />
          </g>
        </g>
        <g transform="scale(1, 0.577) rotate(45)">
          <rect x="-100" y="-100" width="200" height="200" rx="34" fill={isDark ? "rgba(42,38,54,0.84)" : "rgba(255,255,255,0.88)"} stroke={isDark ? "rgba(255,255,255,0.28)" : "#ffffff"} strokeWidth="2" />
          <rect x="-74" y="-74" width="148" height="148" rx="20" fill="#d9f747" fillOpacity="0.18" />
        </g>
      </g>

      {/* Luminous chartreuse light-curtain rays */}
      <g className={paused ? "" : "animate-pulse"} opacity="0.72">
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`lray-${i}`}
            x1={322 + i * 10.4}
            y1={236 + Math.abs(i - 8.5) * 1.4}
            x2={322 + i * 10.4}
            y2={300 + (8.5 - Math.abs(i - 8.5)) * 2.2}
            stroke="url(#limeRay)"
            strokeWidth="2.4"
          />
        ))}
      </g>

      {/* Dashed vertical alignment rails */}
      <line x1="274" y1="158" x2="274" y2="294" stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.34)"} strokeWidth="1.3" strokeDasharray="4 4" />
      <line x1="546" y1="158" x2="546" y2="294" stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.34)"} strokeWidth="1.3" strokeDasharray="4 4" />

      {/* TIER 1: Electric chartreuse top plate */}
      <g className="animate-float-bob">
        <g transform="translate(410, 196)">
          <g transform="translate(0, 24)">
            <g transform="scale(1, 0.577) rotate(45)">
              <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#limeRight)" stroke="#6f9206" strokeWidth="1.5" />
            </g>
          </g>
          <g transform="translate(0, 12)">
            <g transform="scale(1, 0.577) rotate(45)">
              <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#limeLeft)" />
            </g>
          </g>
          <g transform="scale(1, 0.577) rotate(45)" style={{ filter: "drop-shadow(0 0 26px rgba(217,247,71,0.58))" }}>
            <rect x="-102" y="-102" width="204" height="204" rx="34" fill="url(#limeTop)" stroke="#fbffd6" strokeWidth="3.2" />
          </g>
          <g stroke="#3d5204" strokeWidth="2.4" strokeLinecap="round" opacity="0.65">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v-${i}`} x1={-84 + i * 7} y1={41 + i * 4} x2={-84 + i * 7} y2={52 + i * 4} />
            ))}
          </g>
          <g>
            <ellipse cx="74" cy="52" rx="3.2" ry="2.5" fill="#ffffff" />
            <ellipse cx="83" cy="46.8" rx="3.2" ry="2.5" fill="#ffffff" />
            <ellipse cx="92" cy="41.6" rx="3.2" ry="2.5" fill="#ffffff" opacity="0.82" />
          </g>
          <g transform="scale(1, 0.62) rotate(-45)">
            <image href={SITE.logo} x="-48" y="-48" width="96" height="96" style={{ filter: "drop-shadow(0px 7px 6px rgba(34,46,2,0.42))" }} />
          </g>
        </g>
      </g>
    </>
  );
}
