"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function OpeningExperience({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<"loading" | "opening" | "done">("loading");

  useEffect(() => {
    // 1. Show the gate closed briefly to let the user see the image fully
    const loadTimer = setTimeout(() => {
      setStage("opening");
    }, 500); // Faster initial wait

    // 2. Wait for gate to open (1.2s), then show logo with zoom (0.8s), then unmount
    const finishTimer = setTimeout(() => {
      setStage("done");
      onComplete();
    }, 3500); // Faster total animation

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  if (stage === "done") return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-50 overflow-hidden bg-brand-maroon flex items-center justify-center"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      >
        {(stage === "loading" || stage === "opening") && (
          <>
            {/* Background Zooming Entry Point Image (Behind gates) */}
            <motion.div
              initial={{ scale: 1 }}
              animate={stage === "opening" ? { scale: 1.15 } : { scale: 1 }}
              transition={{ duration: 2.5, ease: "easeOut" }} // Faster background zoom
              className="absolute inset-0 z-10"
            >
              <Image
                src="/images/entry-point.png"
                alt="Entry Point"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/20" /> {/* Slight dark overlay to make logo pop */}
            </motion.div>

            {/* Logo at the very end */}
            <AnimatePresence>
              {stage === "opening" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, delay: 1, type: "spring", bounce: 0.4 }} // Fast zoom effect
                  className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                >
                  <div className="relative w-[80%] md:w-[40%] h-[30%] md:h-[50%]">
                    <Image
                      src="/images/maa_ki_dhani_logo_new.png"
                      alt="Maa Ki Dhani Logo"
                      fill
                      sizes="(max-width: 768px) 80vw, 40vw"
                      className="object-contain" // Maintains aspect ratio, perfectly responsive
                      priority // Ensures it preloads and displays immediately without delay
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Left Door */}
            <motion.div
              initial={{ x: 0 }}
              animate={stage === "opening" ? { x: "-100%" } : { x: 0 }}
              transition={{ duration: 1.2, ease: [0.6, 0.05, -0.01, 0.9] }} // Faster gate opening
              className="absolute inset-y-0 left-0 w-1/2 bg-brand-maroon border-r-4 border-brand-red/50 z-30 flex justify-end overflow-hidden shadow-2xl"
            >
              {/* Decorative elements on door */}
              <div className="absolute top-1/4 right-4 md:right-8 w-12 md:w-16 h-24 md:h-32 border-2 border-brand-terracotta/50 rounded-t-full rounded-b-md opacity-40" />
              <div className="absolute bottom-1/4 right-4 md:right-8 w-12 md:w-16 h-24 md:h-32 border-2 border-brand-terracotta/50 rounded-b-full rounded-t-md opacity-40" />
              <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-r from-transparent to-black/40 z-20" />
              
              {/* Men Welcome Image (Hidden on mobile, only on Desktop Corner) */}
              <div className="hidden md:block absolute md:bottom-8 md:left-8 md:w-32 md:h-32 z-10">
                <Image
                  src="/images/men-welcome.png"
                  alt="Men Welcome"
                  fill
                  sizes="128px"
                  className="object-contain object-left-bottom drop-shadow-md"
                  priority
                />
              </div>

              {/* Hindi Text: Padharo Sa */}
              <div className="absolute top-[25%] w-full flex justify-center md:top-[40%] md:w-auto md:left-12 lg:left-24 z-20 pointer-events-none">
                <div 
                  className="flex flex-col md:flex-row items-center md:items-baseline md:gap-3 text-brand-sand text-4xl sm:text-5xl md:text-5xl lg:text-7xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)] font-bold tracking-wider"
                  style={{ fontFamily: '"Playpen Sans Deva", cursive', lineHeight: '1.3' }}
                >
                  <span>पधारो</span>
                  <span>सा</span>
                </div>
              </div>

              {/* Man Image (Now on Left Door) */}
              <div className="absolute bottom-[5%] right-0 w-[400%] md:w-full h-[40%] md:h-[75%]">
                <Image
                  src="/images/man-padharo-v2.png"
                  alt="Man Padharo"
                  fill
                  sizes="(max-width: 768px) 400vw, 100vw"
                  className="object-contain object-right-bottom"
                  priority
                />
              </div>
            </motion.div>

            {/* Right Door */}
            <motion.div
              initial={{ x: 0 }}
              animate={stage === "opening" ? { x: "100%" } : { x: 0 }}
              transition={{ duration: 1.2, ease: [0.6, 0.05, -0.01, 0.9] }} // Faster gate opening
              className="absolute inset-y-0 right-0 w-1/2 bg-brand-maroon border-l-4 border-brand-red/50 z-30 flex justify-start overflow-hidden shadow-2xl"
            >
              {/* Decorative elements on door */}
              <div className="absolute top-1/4 left-4 md:left-8 w-12 md:w-16 h-24 md:h-32 border-2 border-brand-terracotta/50 rounded-t-full rounded-b-md opacity-40" />
              <div className="absolute bottom-1/4 left-4 md:left-8 w-12 md:w-16 h-24 md:h-32 border-2 border-brand-terracotta/50 rounded-b-full rounded-t-md opacity-40" />
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-l from-transparent to-black/40 z-20" />
              
              {/* Ladies Welcome Image (Hidden on mobile, only on Desktop Corner) */}
              <div className="hidden md:block absolute md:bottom-8 md:right-8 md:w-32 md:h-32 z-10">
                <Image
                  src="/images/ladies-welcome.png"
                  alt="Ladies Welcome"
                  fill
                  sizes="128px"
                  className="object-contain object-right-bottom drop-shadow-md"
                  priority
                />
              </div>

              {/* Hindi Text: Maa Ki Dhani */}
              <div className="absolute top-[25%] w-full flex justify-center md:top-[40%] md:w-auto md:right-12 lg:right-24 z-20 pointer-events-none">
                <div 
                  className="flex flex-col md:flex-row items-center md:items-baseline md:gap-3 text-brand-sand text-4xl sm:text-5xl md:text-5xl lg:text-7xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)] font-bold tracking-wider"
                  style={{ fontFamily: '"Playpen Sans Deva", cursive', lineHeight: '1.3' }}
                >
                  <span>मां</span>
                  <span>की</span>
                  <span>ढाणी</span>
                </div>
              </div>

              {/* Woman Image (Now on Right Door) */}
              <div className="absolute bottom-[5%] left-0 w-[400%] md:w-full h-[40%] md:h-[75%]">
                <Image
                  src="/images/woman-padharo-v2.png"
                  alt="Woman Padharo"
                  fill
                  sizes="(max-width: 768px) 400vw, 100vw"
                  className="object-contain object-left-bottom"
                  priority
                />
              </div>
            </motion.div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
