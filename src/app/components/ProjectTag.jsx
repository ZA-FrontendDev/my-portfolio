"use client";
import React from "react";
import { motion } from "framer-motion";

const ProjectTag = ({ name, onClick, isSelected }) => {
  return (
    <button
      onClick={() => onClick(name)}
      aria-pressed={isSelected}
      className={`relative px-5 py-2 text-sm sm:text-base font-medium rounded-full transition-colors duration-300 ${
        isSelected ? "text-[#0b1114]" : "text-[#ADB7BE] hover:text-white"
      }`}
    >
      {isSelected && (
        <motion.span
          layoutId="project-tag-pill"
          className="absolute inset-0 bg-gradient-to-r from-accent to-accent-soft rounded-full shadow-lg shadow-accent/30"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10">{name}</span>
    </button>
  );
};

export default ProjectTag;
