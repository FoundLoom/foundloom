"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Reading progress: a lime hairline along the top edge that fills as the
 * page scrolls.
 */
export default function SiteEffects() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX: progress }}
    />
  );
}
