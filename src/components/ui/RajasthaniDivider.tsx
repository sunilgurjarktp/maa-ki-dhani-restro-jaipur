"use client";

import { motion } from "framer-motion";
import React from "react";

export type DividerVariant = 
  | "floral" 
  | "paisley" 
  | "leaf" 
  | "peacock" 
  | "folk" 
  | "dhani" 
  | "minimal";

interface RajasthaniDividerProps {
  variant?: DividerVariant;
  className?: string; // used for color (e.g. text-brand-maroon) and margins
}

export function RajasthaniDivider({ variant = "floral", className = "" }: RajasthaniDividerProps) {
  // Reveal animation: center-out scale with fade in
  const containerVariants = {
    hidden: { opacity: 0, scaleX: 0.5 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      }
    }
  };

  const renderSvg = () => {
    switch (variant) {
      case "floral":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            {/* Center diamond */}
            <path d="M100 10 L108 20 L100 30 L92 20 Z" />
            {/* Left vine */}
            <path d="M85 20 C 60 0, 40 40, 20 20 C 10 10, 0 20, 0 20" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Left leaves */}
            <circle cx="20" cy="20" r="2" />
            <circle cx="50" cy="15" r="1.5" />
            <circle cx="70" cy="25" r="1.5" />
            {/* Right vine */}
            <path d="M115 20 C 140 0, 160 40, 180 20 C 190 10, 200 20, 200 20" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Right leaves */}
            <circle cx="180" cy="20" r="2" />
            <circle cx="150" cy="15" r="1.5" />
            <circle cx="130" cy="25" r="1.5" />
          </svg>
        );
      case "paisley":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            <circle cx="100" cy="20" r="3" />
            <circle cx="90" cy="20" r="1.5" />
            <circle cx="110" cy="20" r="1.5" />
            {/* Left Paisley simplified */}
            <path d="M75 25 C 85 25, 85 10, 75 10 C 60 10, 50 30, 40 20 C 35 15, 30 20, 30 20" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="55" cy="18" r="2" />
            {/* Right Paisley simplified */}
            <path d="M125 25 C 115 25, 115 10, 125 10 C 140 10, 150 30, 160 20 C 165 15, 170 20, 170 20" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="145" cy="18" r="2" />
            {/* Outer swags */}
            <path d="M20 20 C 10 20, 5 20, 0 20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            <path d="M180 20 C 190 20, 195 20, 200 20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
        );
      case "leaf":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            {/* Center dot array */}
            <circle cx="100" cy="20" r="4" />
            <circle cx="100" cy="10" r="2" />
            <circle cx="100" cy="30" r="2" />
            {/* Left leaves */}
            <path d="M90 20 Q 70 5 50 20 Q 70 35 90 20" />
            <path d="M45 20 Q 30 10 15 20 Q 30 30 45 20" />
            <circle cx="5" cy="20" r="1.5" />
            {/* Right leaves */}
            <path d="M110 20 Q 130 5 150 20 Q 130 35 110 20" />
            <path d="M155 20 Q 170 10 185 20 Q 170 30 155 20" />
            <circle cx="195" cy="20" r="1.5" />
          </svg>
        );
      case "peacock":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            {/* Center motif */}
            <path d="M100 12 A 8 8 0 0 0 100 28 A 8 8 0 0 0 100 12" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="20" r="3" />
            {/* Left Peacock neck and head */}
            <path d="M85 20 C 60 30, 40 5, 20 20 C 15 25, 20 30, 25 25" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="20" cy="17" r="1.5" />
            <path d="M22 14 L 18 10 M 24 14 L 22 10 M 20 14 L 14 11" stroke="currentColor" strokeWidth="1" />
            {/* Right Peacock neck and head */}
            <path d="M115 20 C 140 30, 160 5, 180 20 C 185 25, 180 30, 175 25" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="180" cy="17" r="1.5" />
            <path d="M178 14 L 182 10 M 176 14 L 178 10 M 180 14 L 186 11" stroke="currentColor" strokeWidth="1" />
            {/* Outer line */}
            <path d="M0 20 L 10 20 M 190 20 L 200 20" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        );
      case "folk":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            <rect x="95" y="15" width="10" height="10" transform="rotate(45 100 20)" />
            <path d="M85 20 Q 65 35 45 20 T 5 20" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M115 20 Q 135 35 155 20 T 195 20" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="65" cy="17" r="2" />
            <circle cx="25" cy="17" r="2" />
            <circle cx="135" cy="17" r="2" />
            <circle cx="175" cy="17" r="2" />
            <path d="M85 20 Q 65 5 45 20 T 5 20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M115 20 Q 135 5 155 20 T 195 20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        );
      case "dhani":
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            <path d="M90 20 L100 5 L110 20 L100 35 Z" />
            <path d="M60 20 L70 10 L80 20 L70 30 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M120 20 L130 10 L140 20 L130 30 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="0" y1="20" x2="50" y2="20" stroke="currentColor" strokeWidth="1.5" />
            <line x1="150" y1="20" x2="200" y2="20" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="25" cy="20" r="2.5" />
            <circle cx="175" cy="20" r="2.5" />
            <circle cx="10" cy="20" r="1.5" />
            <circle cx="190" cy="20" r="1.5" />
          </svg>
        );
      case "minimal":
      default:
        return (
          <svg viewBox="0 0 200 40" fill="currentColor" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
            <rect x="96" y="16" width="8" height="8" transform="rotate(45 100 20)" />
            <path d="M0 20 C 40 20, 60 20, 90 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M110 20 C 140 20, 160 20, 200 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="75" cy="20" r="1.5" />
            <circle cx="125" cy="20" r="1.5" />
          </svg>
        );
    }
  };

  return (
    <div className={`w-[150px] sm:w-[250px] md:w-[350px] lg:w-[450px] xl:w-[550px] h-[12px] sm:h-[16px] md:h-[20px] lg:h-[24px] mx-auto flex items-center justify-center ${className}`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="w-full h-full origin-center text-current"
      >
        {renderSvg()}
      </motion.div>
    </div>
  );
}
