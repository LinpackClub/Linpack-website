"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Slim top scroll-progress indicator tracking vertical page progress */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#763984] via-[#228a56] to-[#d9f747]"
    />
  );
}
