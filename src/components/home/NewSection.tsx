"use client";

import { motion } from "framer-motion";

export function NewSection() {
  return (
    <section className="py-20 md:py-32 bg-brand-hero-primary relative overflow-hidden">
      
      {/* Decorative Right Corner Camel */}
      <img 
        src="/images/camel.jpg" 
        alt="Decorative Camel" 
        className="absolute right-0 bottom-0 w-[140px] sm:w-[200px] md:w-[260px] lg:w-[320px] xl:w-[400px] object-contain object-right-bottom opacity-40 mix-blend-multiply pointer-events-none z-0 transition-all duration-300"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Empty container ready for new content */}
        <div className="w-full min-h-[40vh] md:min-h-[50vh]">
          
        </div>

      </div>
    </section>
  );
}
