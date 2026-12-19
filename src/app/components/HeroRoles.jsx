"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const roles = ["Frontend Developer", "Mobile App Developer", "Freelancer"];

export default function HeroRoles() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % roles.length);
    }, 3800);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <span className="hero-role-line">
      <span className="sr-only">Frontend Developer, Mobile App Developer, Freelancer</span>
      <span className="hero-role-marker" aria-hidden="true" />
      <span className="hero-role-window" aria-hidden="true">
        {reduceMotion ? (
          <span className="hero-role-text">{roles[0]}</span>
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.span
              key={roles[index]}
              className="hero-role-text"
              initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {roles[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
