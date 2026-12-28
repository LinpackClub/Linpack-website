"use client";

import { HERO_NODES } from "./heroNodes";

interface StackTilesProps {
  activeIdx: number;
  onSelect: (index: number) => void;
  paused: boolean;
  isDark: boolean;
}

const SIGNAL_PATHS = [
  "M228 188 L302 232 C314 239 322 246 336 246 H364",
  "M592 184 L518 228 C506 235 496 244 482 244 H456",
  "M214 380 L282 342 C294 335 304 336 322 336 H368",
  "M604 378 L536 340 C524 333 514 334 494 334 H452",
];

const SOLDER_RINGS: Array<[number, number]> = [
  [228, 188],
  [592, 184],
  [214, 380],
  [604, 378],
];

export function StackTiles({ activeIdx, onSelect, paused, isDark }: StackTilesProps) {
  return (
    <>
      {SIGNAL_PATHS.map((d, i) => (
        <g key={i}>
          <path
            d={d}
            stroke={isDark ? "rgba(192,132,252,0.58)" : "rgba(126,34,206,0.44)"}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {!paused && (
            <>
              <path
                d={d}
                stroke={activeIdx === i ? "#d8b4fe" : "#a855f7"}
                strokeWidth={activeIdx === i ? 6.5 : 4.5}
                strokeLinecap="round"
                pathLength="1"
                filter="url(#violetComet)"
                className={i % 2 === 0 ? "pcb-pulse" : "pcb-pulse-slow"}
              />
              <path
                d={d}
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinecap="round"
                pathLength="1"
                className={i % 2 === 0 ? "pcb-pulse" : "pcb-pulse-slow"}
              />
            </>
          )}
        </g>
      ))}

      {SOLDER_RINGS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3.5"
          fill={isDark ? "#0f0e16" : "#ffffff"}
          stroke="#9333ea"
          strokeWidth="1.6"
        />
      ))}

      {HERO_NODES.map((node, i) => {
        const isSelected = activeIdx === i;
        const Icon = node.Icon;
        return (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y})`}
            onClick={() => onSelect(i)}
            onMouseEnter={() => onSelect(i)}
            style={{ cursor: "pointer" }}
          >
            <ellipse cx="0" cy="26" rx="54" ry="26" fill="url(#stackFloorShadow)" opacity="0.65" />
            <g transform="translate(0, 9)">
              <g transform="scale(1, 0.577) rotate(45)">
                <rect
                  x="-44"
                  y="-44"
                  width="88"
                  height="88"
                  rx="18"
                  fill={isSelected ? "#a855f7" : isDark ? "#2d2640" : "#cfc7dc"}
                  style={isSelected ? { filter: "drop-shadow(0 0 18px rgba(168,85,247,0.95))" } : undefined}
                />
              </g>
            </g>
            <g transform="scale(1, 0.577) rotate(45)">
              <rect
                x="-44"
                y="-44"
                width="88"
                height="88"
                rx="18"
                fill="url(#tileTop)"
                stroke={isSelected ? "#e9d5ff" : isDark ? "rgba(216,180,254,0.48)" : "#ddd5e8"}
                strokeWidth={isSelected ? 3 : 1.7}
              />
            </g>
            <g transform="scale(1, 0.577) rotate(-45) translate(-16, -16)">
              <Icon
                width={32}
                height={32}
                strokeWidth={2.2}
                color={isSelected ? (isDark ? "#d9f747" : "#7e22ce") : isDark ? "#eae4f5" : "#30152f"}
              />
            </g>
          </g>
        );
      })}
    </>
  );
}
