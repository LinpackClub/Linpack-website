// Disabled: site uses the default cursor. To restore, uncomment this file, its import and
// <LinpackCursor /> in src/app/layout.tsx, and the has-linpack-cursor rule in src/app/animations.css.

// "use client";
//
// import { useEffect, useState } from "react";
// import { AnimatePresence, motion, useSpring } from "framer-motion";
// import { SITE } from "@/data/club";
//
// interface Ripple {
//   id: number;
//   x: number;
//   y: number;
// }
//
// interface Spark {
//   id: number;
//   x: number;
//   y: number;
// }
//
// /**
//  * Custom LINPACK Logo Cursor with rich interactive effects:
//  * - Real /linpack/logo.webp smoothly following pointer + subtle spin
//  * - Trailing glowing halo ring that expands & shifts chartreuse on links/buttons
//  * - Expanding electric shockwave ripple on every click
//  * - Subtle fading spark trail on pointer sweeps
//  */
// export function LinpackCursor() {
//   const [enabled, setEnabled] = useState(false);
//   const [visible, setVisible] = useState(false);
//   const [hovering, setHovering] = useState(false);
//   const [pressed, setPressed] = useState(false);
//   const [ripples, setRipples] = useState<Ripple[]>([]);
//   const [sparks, setSparks] = useState<Spark[]>([]);
//
//   const logoX = useSpring(-100, { damping: 30, stiffness: 520, mass: 0.28 });
//   const logoY = useSpring(-100, { damping: 30, stiffness: 520, mass: 0.28 });
//   const haloX = useSpring(-100, { damping: 24, stiffness: 210, mass: 0.6 });
//   const haloY = useSpring(-100, { damping: 24, stiffness: 210, mass: 0.6 });
//
//   useEffect(() => {
//     const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
//     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (!fine || reduced) return;
//
//     setEnabled(true);
//     document.body.classList.add("has-linpack-cursor");
//
//     let sparkTick = 0;
//     let idCounter = 0;
//
//     const onMove = (e: MouseEvent) => {
//       logoX.set(e.clientX);
//       logoY.set(e.clientY);
//       haloX.set(e.clientX);
//       haloY.set(e.clientY);
//       setVisible(true);
//
//       const target = e.target as HTMLElement | null;
//       setHovering(Boolean(target?.closest("a, button, summary, input, textarea, [role='button']")));
//
//       // Emit subtle fading spark every few moves
//       sparkTick += 1;
//       if (sparkTick % 4 === 0) {
//         const sparkId = ++idCounter;
//         setSparks((prev) => [...prev.slice(-7), { id: sparkId, x: e.clientX, y: e.clientY }]);
//         window.setTimeout(() => {
//           setSparks((prev) => prev.filter((s) => s.id !== sparkId));
//         }, 420);
//       }
//     };
//
//     const onDown = (e: MouseEvent) => {
//       setPressed(true);
//       const ripId = ++idCounter;
//       setRipples((prev) => [...prev.slice(-4), { id: ripId, x: e.clientX, y: e.clientY }]);
//       window.setTimeout(() => {
//         setRipples((prev) => prev.filter((r) => r.id !== ripId));
//       }, 650);
//     };
//
//     const onUp = () => setPressed(false);
//     const onLeave = () => setVisible(false);
//
//     window.addEventListener("mousemove", onMove, { passive: true });
//     window.addEventListener("mousedown", onDown);
//     window.addEventListener("mouseup", onUp);
//     document.addEventListener("mouseleave", onLeave);
//
//     return () => {
//       document.body.classList.remove("has-linpack-cursor");
//       window.removeEventListener("mousemove", onMove);
//       window.removeEventListener("mousedown", onDown);
//       window.removeEventListener("mouseup", onUp);
//       document.removeEventListener("mouseleave", onLeave);
//     };
//   }, [haloX, haloY, logoX, logoY]);
//
//   if (!enabled) return null;
//
//   return (
//     <div aria-hidden="true" className="pointer-events-none hidden lg:block fixed inset-0 z-[9999] overflow-hidden">
//       {/* Subtle Spark Trail */}
//       <AnimatePresence>
//         {sparks.map((s) => (
//           <motion.span
//             key={s.id}
//             initial={{ opacity: 0.7, scale: 1 }}
//             animate={{ opacity: 0, scale: 0.1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.42, ease: "easeOut" }}
//             style={{
//               position: "fixed",
//               left: s.x,
//               top: s.y,
//               translateX: "-50%",
//               translateY: "-50%",
//             }}
//             className="h-1.5 w-1.5 rounded-full bg-[#d9f747] shadow-[0_0_8px_#d9f747]"
//           />
//         ))}
//       </AnimatePresence>
//
//       {/* Click Shockwave Ripples */}
//       <AnimatePresence>
//         {ripples.map((r) => (
//           <motion.span
//             key={r.id}
//             initial={{ opacity: 0.85, scale: 0.25 }}
//             animate={{ opacity: 0, scale: 2.6 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
//             style={{
//               position: "fixed",
//               left: r.x,
//               top: r.y,
//               translateX: "-50%",
//               translateY: "-50%",
//             }}
//             className="h-12 w-12 rounded-full border-2 border-[#d9f747] shadow-[0_0_18px_rgba(217,247,71,0.55)]"
//           />
//         ))}
//       </AnimatePresence>
//
//       {/* Trailing Glowing Halo Ring */}
//       <motion.div
//         style={{
//           x: haloX,
//           y: haloY,
//           translateX: "-50%",
//           translateY: "-50%",
//         }}
//         animate={{
//           opacity: visible ? (hovering ? 0.95 : 0.55) : 0,
//           width: hovering ? 56 : pressed ? 28 : 42,
//           height: hovering ? 56 : pressed ? 28 : 42,
//           borderColor: hovering ? "#d9f747" : "rgba(33,158,188,0.65)",
//           backgroundColor: hovering ? "rgba(217,247,71,0.12)" : "rgba(33,158,188,0.06)",
//         }}
//         transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
//         className="fixed left-0 top-0 rounded-full border backdrop-blur-[1px]"
//       />
//
//       {/* Primary Real LINPACK Knot Logo Cursor */}
//       <motion.div
//         style={{
//           x: logoX,
//           y: logoY,
//           translateX: "-50%",
//           translateY: "-50%",
//         }}
//         animate={{
//           opacity: visible ? 1 : 0,
//           scale: pressed ? 0.78 : hovering ? 1.2 : 1,
//         }}
//         transition={{ duration: 0.16 }}
//         className="fixed left-0 top-0 flex items-center justify-center"
//       >
//         <img
//           src={SITE.logo}
//           alt=""
//           className="h-7 w-7 object-contain drop-shadow-[0_0_10px_rgba(33,158,188,0.8)] animate-slow-spin"
//         />
//       </motion.div>
//     </div>
//   );
// }
