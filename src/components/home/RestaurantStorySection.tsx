"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

export function RestaurantStorySection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="restaurant" className="relative w-full overflow-hidden bg-transparent">
      <div className="w-full relative flex justify-center items-center">
        
        {/* Background Image containing the layout */}
        <img 
          src="/images/second_section.png" 
          alt="Our Restaurant" 
          className="w-full h-auto object-contain"
          onError={(e) => { e.currentTarget.src = "/images/cultural_d.png"; }} 
        />

        {/* 
          Interactive Hover Button overlaying the image CTA.
          Because the image scales proportionally (w-full h-auto), this button will ALWAYS stay perfectly locked in place 
          as long as you use fixed percentages.
          
          TODO FOR YOU: 
          1. Adjust 'left-[22%]' and 'bottom-[25%]' to exactly match where the button is painted.
          2. Adjust 'w-[20%]' and 'h-[8%]' to match the width and height of the painted button.
          Do not add md: or lg: overrides to these 4 properties!
        */}
        <a 
          href="/menu"
          className="absolute left-[7.5%] bottom-[20.5%] w-[16%] h-[5%] 
                     bg-[#5a1b1b] hover:bg-[#3a1010]
                     text-[#F8E8C5] rounded-full flex items-center justify-center gap-1 sm:gap-2 md:gap-3 
                     font-semibold text-[1vw] md:text-[13px] shadow-lg transition-colors duration-300 overflow-hidden"
          style={{ fontFamily: '"DM Sans", "Inter", sans-serif' }}
        >
          <span className="opacity-60 absolute left-2 md:left-4">✧</span>
          <span className="truncate">Explore Our Menu</span>
          <span className="opacity-60 absolute right-2 md:right-4">✧</span>
        </a>

      </div>
    </section>
  );
}
