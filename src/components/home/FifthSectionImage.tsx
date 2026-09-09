"use client";

import { motion } from "framer-motion";

export function FifthSectionImage() {
  return (
    <section className="relative w-full pt-24 lg:pt-32 pb-0 bg-brand-cream overflow-hidden flex flex-col">
      
      {/* Full section transparent background */}
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-multiply pointer-events-none">
        <img 
          src="/images/6th_section_bg.jpg" 
          alt="Section Background" 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10 mb-16 lg:mb-24">
        
        {/* Text Side (Clean Theme) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center items-center text-center"
        >
          <span className="text-brand-terracotta font-sans text-sm tracking-[0.2em] uppercase font-bold mb-4 block">
            Experience the Ambiance
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-hindi text-brand-maroon mb-6 font-bold leading-tight">
            हमारा माहौल
          </h2>
          <div className="w-16 h-1 bg-brand-terracotta mb-8 rounded-full" />
          
          <p className="text-brand-text/70 font-sans text-lg sm:text-xl leading-relaxed mb-10">
            Step into a space where traditional Rajasthani warmth meets modern comfort. Our dining hall is designed to reflect the vibrant culture, ensuring every meal feels like a royal feast under a canopy of colors.
          </p>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#visit" 
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-brand-maroon text-brand-maroon font-sans font-semibold rounded-full hover:bg-brand-maroon hover:text-brand-cream transition-colors"
          >
            Reserve a Table
          </motion.a>
        </motion.div>

      </div>

      {/* Bottom Content Image (Responsively Locked) */}
      <div className="w-full relative mt-auto">
        <img 
          src="/images/5th_section_content.png" 
          alt="Section Content Footer" 
          className="w-full h-auto block"
          loading="lazy"
        />
      </div>
    </section>
  );
}
