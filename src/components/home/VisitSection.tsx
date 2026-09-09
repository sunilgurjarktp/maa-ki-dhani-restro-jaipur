"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

export function VisitSection() {
  return (
    <section id="visit" className="py-24 md:py-32 bg-brand-maroon relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/SaveClip.App_755695489_18236619199312349_4374301267972575672_n.jpg')] bg-repeat opacity-30 mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-brand-cream"
          >
            <h2 className="text-5xl md:text-7xl font-hindi mb-4 font-bold drop-shadow-md text-brand-sand">
              पधारो म्हारे देश
            </h2>
            <h3 className="text-2xl md:text-3xl font-serif text-brand-cream/80 mb-10 italic">
              Come for the food.<br />Stay for the experience.
            </h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-brand-red/20 text-brand-terracotta mt-1">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-lg uppercase tracking-wider mb-1">Location</h4>
                  <p className="font-sans text-brand-cream/70 text-lg">Maa Ki Dhani, Jaipur,<br />Rajasthan, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-brand-red/20 text-brand-terracotta mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-lg uppercase tracking-wider mb-1">Hours</h4>
                  <p className="font-sans text-brand-cream/70 text-lg">Everyday<br />11:00 AM – 11:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-brand-red/20 text-brand-terracotta mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-lg uppercase tracking-wider mb-1">Booking</h4>
                  <p className="font-sans text-brand-cream/70 text-lg">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-brand-cream text-brand-maroon font-sans font-semibold rounded-full shadow-lg hover:bg-white transition-colors text-center w-full sm:w-auto">
                Plan Your Visit
              </button>
              <button className="px-8 py-4 bg-transparent border border-brand-cream/30 text-brand-cream font-sans font-medium rounded-full hover:bg-brand-cream/10 transition-colors text-center w-full sm:w-auto">
                Get Directions
              </button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-4 border-brand-cream/20">
              <img 
                src="/images/SaveClip.App_649339015_18512466487076674_5991589673405259833_n.jpg" 
                alt="Welcome to Maa Ki Dhani"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon/80 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-center border border-brand-cream/30 p-6 backdrop-blur-md bg-brand-maroon/30 rounded-xl">
                <p className="text-brand-sand font-hindi text-2xl font-medium">
                  We look forward to welcoming you
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
