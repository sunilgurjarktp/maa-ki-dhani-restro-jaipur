"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 3.5 }} // delay after gate opens
        className={`fixed top-0 w-full z-40 transition-colors duration-300 ${
          isScrolled ? "bg-brand-sand/90 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/images/maa_ki_dhani_logo.png" 
              alt="Maa Ki Dhani Logo" 
              className="h-12 w-auto object-contain drop-shadow-sm"
            />
          </div>

          <div className="hidden md:flex items-center gap-8 text-2xl caveat-brush-regular text-brand-text/90">
            <a href="#about" className="hover:text-white active:text-white transition-colors">Experience</a>
            <a href="#menu" className="hover:text-white active:text-white transition-colors">Menu</a>
            <a href="#gallery" className="hover:text-white active:text-white transition-colors">Gallery</a>
            <a href="#visit" className="hover:text-white active:text-white transition-colors">Visit Us</a>
          </div>

          <div className="hidden md:block">
            <a href="#visit" className="px-5 py-2.5 bg-brand-maroon text-brand-cream text-sm font-medium rounded-full hover:bg-brand-red transition-colors shadow-md">
              Book a Table
            </a>
          </div>

          <button
            className="md:hidden text-brand-maroon p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed inset-0 z-50 bg-brand-sand/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-12"
          >
            <button
              className="absolute top-6 right-6 text-brand-maroon p-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col gap-8 text-4xl caveat-brush-regular text-center mt-12 text-brand-maroon">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white active:text-white transition-colors">Experience</a>
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white active:text-white transition-colors">Menu</a>
              <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white active:text-white transition-colors">Gallery</a>
              <a href="#visit" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white active:text-white transition-colors">Visit Us</a>
            </div>
            <div className="mt-auto mb-8 mx-auto w-full max-w-sm">
              <a href="#visit" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-center px-6 py-4 bg-brand-maroon text-brand-cream text-lg font-medium rounded-full shadow-lg">
                Book a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
