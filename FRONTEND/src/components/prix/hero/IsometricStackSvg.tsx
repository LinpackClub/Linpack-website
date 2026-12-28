"use client";

import { StackDefs } from "./StackDefs";
import { StackTiles } from "./StackTiles";
import { StackSlabs } from "./StackSlabs";

interface IsometricStackSvgProps {
  activeIdx: number;
  onSelect: (index: number) => void;
  paused: boolean;
  isDark: boolean;
  pulseKey: number;
}

const CROSSHAIRS: Array<[number, number]> = [
  [302, 132], [442, 74], [588, 128], [218, 282], [592, 272], [326, 444], [516, 428],
];

export function IsometricStackSvg({
  activeIdx,
  onSelect,
  paused,
  isDark,
  pulseKey,
}: IsometricStackSvgProps) {
  return (
    <svg
      key={pulseKey}
      viewBox="0 0 820 520"
      className="w-full max-w-[660px] h-auto select-none overflow-visible"
      fill="none"
    >
      <StackDefs isDark={isDark} />

      <g stroke={isDark ? "rgba(255,255,255,0.045)" : "rgba(48,21,47,0.055)"} strokeWidth="1">
        <path d="M90 290 L410 105 L730 290 L410 475 Z" />
        <path d="M160 250 L480 435" />
        <path d="M260 192 L580 377" />
        <path d="M660 250 L340 435" />
        <path d="M560 192 L240 377" />
      </g>

      {CROSSHAIRS.map(([cx, cy], i) => (
        <g key={i} stroke={isDark ? "rgba(255,255,255,0.28)" : "rgba(48,21,47,0.28)"} strokeWidth="1.2">
          <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} />
          <line x1={cx} y1={cy - 5} x2={cx} y2={cy + 5} />
        </g>
      ))}

      <g stroke={isDark ? "rgba(196,181,253,0.16)" : "rgba(118,57,132,0.16)"} strokeWidth="1.1">
        <path d="M126 112 L248 182 L308 182" />
        <path d="M694 114 L574 184 L518 184" />
        <path d="M108 398 L254 316 L328 316" />
        <path d="M712 400 L568 316 L496 316" />
        <path d="M284 480 L388 422" />
        <path d="M532 480 L432 422" />
      </g>

      <StackTiles activeIdx={activeIdx} onSelect={onSelect} paused={paused} isDark={isDark} />
      <StackSlabs paused={paused} isDark={isDark} />
    </svg>
  );
}
