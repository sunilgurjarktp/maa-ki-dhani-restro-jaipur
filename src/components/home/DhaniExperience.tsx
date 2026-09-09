"use client";

import { motion } from "framer-motion";

export function DhaniExperience() {
  return (
    <section className="relative w-full py-32 md:py-48 flex items-center justify-center overflow-hidden">
      {/* Background with subtle parallax */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-maroon/70 z-10 mix-blend-multiply" />
        <img 
          src="/images/SaveClip.App_624685894_17976521354990043_6253140015130325712_n.jpg" 
          alt="Inside the Dhani"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-brand-cream">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-sans tracking-[0.2em] uppercase font-bold text-brand-sand mb-6 block"
        >
          Inside The Dhani
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-hindi mb-8 font-bold drop-shadow-lg"
        >
          हमारी धाणी
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl font-serif leading-relaxed max-w-2xl mx-auto drop-shadow-md"
        >
          Built with traditional mud and reed, illuminated by the warm glow of hanging lamps, our space is designed to transport you straight to a rustic Rajasthani village. 
        </motion.p>
      </div>
    </section>
  );
}
