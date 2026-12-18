"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export default function PortfolioMotion({ children }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="reading-progress" style={{ scaleX }} aria-hidden="true" />
      {children}
    </MotionConfig>
  );
}
