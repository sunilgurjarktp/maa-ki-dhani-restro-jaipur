"use client";

import { motion } from "framer-motion";

const galleryImages = [
  { src: "/images/SaveClip.App_619426909_18077266082605838_8543227201673598182_n.jpg", label: "Dhani Decor" },
  { src: "/images/SaveClip.App_743016711_18333983899253561_9126250371668172691_n.jpg", label: "Traditional Food" },
  { src: "/images/SaveClip.App_649666799_18512466478076674_7378532248138483164_n.jpg", label: "Culture" },
  { src: "/images/SaveClip.App_656633654_17942270649078302_8925783782466787492_n.jpg", label: "Ambience" },
  { src: "/images/SaveClip.App_688769597_122123435349187949_2119577293731032943_n.jpg", label: "Tradition" },
  { src: "/images/SaveClip.App_755695489_18236619199312349_4374301267972575672_n.jpg", label: "People" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-hindi text-brand-maroon mb-3"
          >
            हमारी धाणी की झलक
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl font-serif text-brand-text/70 uppercase tracking-widest"
          >
            Follow The Journey
          </motion.h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer shadow-md bg-brand-sand ${
                index === 0 || index === 3 ? 'col-span-2 md:col-span-1 md:row-span-2 aspect-[4/3] md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img 
                src={image.src} 
                alt={image.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-maroon/0 group-hover:bg-brand-maroon/20 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-brand-cream font-sans font-medium tracking-widest uppercase text-sm drop-shadow-md transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                  {image.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
