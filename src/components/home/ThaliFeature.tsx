"use client";

import { motion } from "framer-motion";

export function ThaliFeature() {
  return (
    <section className="py-24 bg-brand-maroon text-brand-cream relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-sand via-brand-maroon to-brand-maroon" />
      <div className="absolute inset-x-0 top-0 h-4 bg-[url('/images/SaveClip.App_755695489_18236619199312349_4374301267972575672_n.jpg')] bg-repeat-x opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1"
          >
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square w-full max-w-xl mx-auto rounded-full overflow-hidden border-8 border-brand-cream/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <img 
                src="/images/SaveClip.App_753381668_18333983731253561_8683971580170046541_n.jpg" 
                alt="Traditional Rajasthani Thali"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 text-center lg:text-left"
          >
            <span className="text-brand-terracotta font-sans text-sm tracking-[0.2em] uppercase font-bold mb-4 block">
              Signature Experience
            </span>
            <h2 className="text-5xl md:text-7xl font-hindi mb-6 font-bold text-brand-sand drop-shadow-md">
              राजस्थानी थाली
            </h2>
            <h3 className="text-2xl md:text-3xl font-serif text-brand-cream/90 mb-8 italic">
              "एक थाली में राजस्थान की पूरी कहानी।"
            </h3>
            <p className="text-lg font-sans text-brand-cream/70 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
              A taste of Rajasthan, served together. Our signature thali is a curated journey of flavours, featuring the perfect balance of sweet, spicy, and savory dishes. It’s an authentic feast that honors the rich culinary heritage of the desert state.
            </p>
            
            <a href="#menu" className="inline-block px-8 py-4 bg-brand-cream text-brand-maroon font-sans font-semibold rounded-full shadow-lg hover:bg-brand-sand transition-colors">
              Explore Thali Menu
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
