"use client";

import { MotionConfig } from "framer-motion";

export default function PortfolioMotion({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
