"use client";

import { motion } from "framer-motion";

const floatingImages = [
  { id: 1, src: "/images/food_processing/proc_1.png", top: "10%", left: "5%", width: "16%", rot: -6, delay: 0.1 },
  { id: 2, src: "/images/food_processing/proc_2.png", top: "35%", left: "12%", width: "18%", rot: 4, delay: 0.3 },
  { id: 3, src: "/images/food_processing/proc_3.png", top: "60%", left: "4%", width: "15%", rot: -8, delay: 0.5 },
  { id: 4, src: "/images/food_processing/proc_4.png", top: "80%", left: "15%", width: "17%", rot: 5, delay: 0.7 },
  { id: 5, src: "/images/food_processing/proc_5.png", top: "15%", right: "8%", width: "17%", rot: 7, delay: 0.2 },
  { id: 6, src: "/images/food_processing/proc_6.png", top: "40%", right: "18%", width: "15%", rot: -5, delay: 0.4 },
  { id: 7, src: "/images/food_processing/proc_7.png", top: "65%", right: "6%", width: "18%", rot: 6, delay: 0.6 }
];

export function FoodShowcase() {
  return (
    <section id="menu" className="relative w-full overflow-hidden bg-brand-hero-primary">
      <div className="w-full relative flex justify-center items-center isolate" style={{ containerType: 'inline-size' }}>
        
        {/* Main Background Image */}
        <img 
          src="/images/fourth_section.png" 
          alt="Maa Ki Dhani 4th Section" 
          className="w-full h-auto object-contain block z-0"
          loading="lazy"
        />

        {/* Central Text & Features (Proportionally Locked) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45%] text-center
                     bg-brand-sand/90 backdrop-blur-md flex flex-col items-center border border-brand-maroon/20"
          style={{ 
            padding: '3cqi', 
            borderRadius: '2cqi',
            boxShadow: '0 2cqi 5cqi rgba(66,44,30,0.4)'
          }}
        >
          {/* Corner attached image (Screenshot ...112630) */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
            transition={{ type: "spring", delay: 0.8 }}
            className="absolute z-30 border border-[#fffdf9] bg-[#fbf7ef] overflow-hidden"
            style={{
              bottom: '-3cqi',
              right: '-3cqi',
              width: '10cqi',
              height: '10cqi',
              borderRadius: '1cqi',
              boxShadow: '0 1cqi 3cqi rgba(66,44,30,0.3)'
            }}
          >
            <img 
              src="/images/food_processing/proc_8.png" 
              alt="Food Processing Detail" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
          <span 
            className="text-brand-terracotta font-sans tracking-[0.2em] uppercase font-bold block"
            style={{ fontSize: '1cqi', marginBottom: '1cqi' }}
          >
            Authentic Preparation
          </span>
          <h2 
            className="font-hindi text-brand-maroon drop-shadow-sm font-bold"
            style={{ fontSize: '3.5cqi', marginBottom: '1.5cqi', lineHeight: 1.1 }}
          >
            देसी स्वाद, हाथों का जादू
          </h2>
          <p 
            className="text-brand-text/80 font-sans leading-relaxed"
            style={{ fontSize: '1.2cqi', marginBottom: '2.5cqi' }}
          >
            Experience the true essence of Rajasthan. Every dish is crafted with love, using age-old techniques that preserve the authentic flavors of our heritage.
          </p>
          
          <div className="grid grid-cols-2 w-full text-left" style={{ gap: '1.5cqi' }}>
            {[
              'Stone-ground Spices', 
              'Slow-cooked on Chulha', 
              'Farm-fresh Produce', 
              'No Artificial Colors'
            ].map(feature => (
              <div key={feature} className="flex items-center" style={{ gap: '0.8cqi' }}>
                <div className="bg-brand-terracotta shrink-0 rounded-full" style={{ width: '0.6cqi', height: '0.6cqi' }} />
                <span className="text-brand-maroon font-medium font-sans" style={{ fontSize: '1.1cqi' }}>{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Floating Framed Images Overlay */}
        {floatingImages.map((img) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.5, rotate: 0, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, rotate: img.rot, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 15, 
              delay: img.delay 
            }}
            whileHover={{ 
              scale: 1.1, 
              rotate: 0, 
              zIndex: 50,
              transition: { duration: 0.3 } 
            }}
            className="absolute z-10 border-[clamp(2px,0.5vw,6px)] border-[#fffdf9] bg-[#fbf7ef] rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-[0_clamp(5px,1vw,15px)_clamp(10px,2vw,35px)_rgba(66,44,30,0.3)] overflow-hidden cursor-pointer"
            style={{
              top: img.top,
              ...(img.left ? { left: img.left } : {}),
              ...(img.right ? { right: img.right } : {}),
              width: img.width,
              aspectRatio: "1/1" // Keep them square tags
            }}
          >
            <img 
              src={img.src} 
              alt={`Food Processing ${img.id}`} 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}

      </div>
    </section>
  );
}
