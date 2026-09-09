"use client";

import { motion } from "framer-motion";

export function CultureStory() {
  return (
    <section className="py-24 md:py-32 bg-brand-sand relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-hindi text-brand-maroon mb-2">
              हमारी पहचान
            </h2>
            <h3 className="text-2xl md:text-3xl font-serif text-brand-text/70 mb-8 font-medium">
              हमारी संस्कृति
            </h3>
            
            <p className="text-xl md:text-2xl font-serif text-brand-text/90 leading-relaxed mb-8">
              Rajasthan is not only about colours and architecture. It is about people, traditions, hospitality and the warmth of welcoming guests.
            </p>
            
            <p className="text-base font-sans text-brand-text/70 leading-relaxed max-w-lg">
              At Maa Ki Dhani, we celebrate this living heritage. Our staff, dressed in traditional attire, carry the spirit of the desert in their smiles. From folk music that echoes through the evening to the intricate handcrafted ornaments that adorn our walls, every detail is a tribute to the rich cultural tapestry of our land.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[3/4] md:aspect-[4/3] lg:aspect-[4/5] rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl border-4 border-brand-cream bg-brand-terracotta/10">
              <img 
                src="/images/SaveClip.App_618978921_18077266091605838_3360274107234751582_n.jpg" 
                alt="Rajasthani People and Culture"
                className="w-full h-full object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 border border-brand-maroon/20 rounded-tl-[96px] rounded-br-[96px] mix-blend-overlay pointer-events-none" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
