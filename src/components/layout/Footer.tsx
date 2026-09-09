import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-maroon text-brand-cream relative overflow-hidden">
      {/* Subtle traditional border at the top */}
      <div className="absolute top-0 left-0 w-full h-2 bg-brand-terracotta opacity-50" />
      <div className="absolute top-2 left-0 w-full flex space-x-4 overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-12 h-6 border-b-2 border-r-2 border-brand-cream transform rotate-45 flex-shrink-0" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-serif font-bold tracking-tight mb-2">MAA KI DHANI</h2>
              <p className="text-xl font-hindi text-brand-sand">स्वाद और संस्कृति के संग</p>
            </div>
            <p className="text-brand-cream/80 text-sm font-sans leading-relaxed">
              An authentic journey through the flavours, warmth and traditions of Rajasthan. Experience the true essence of desi hospitality.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="px-3 py-1 bg-brand-red/20 rounded-full hover:bg-brand-red/40 transition-colors text-sm font-semibold">
                IG
              </a>
              <a href="#" className="px-3 py-1 bg-brand-red/20 rounded-full hover:bg-brand-red/40 transition-colors text-sm font-semibold">
                FB
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold text-brand-sand uppercase tracking-wider">Explore</h3>
            <ul className="space-y-3 text-sm font-sans text-brand-cream/90">
              <li><a href="#about" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-terracotta">›</span> Experience</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-terracotta">›</span> Menu & Thali</a></li>
              <li><a href="#culture" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-terracotta">›</span> Culture</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors flex items-center gap-2"><span className="text-brand-terracotta">›</span> Gallery</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold text-brand-sand uppercase tracking-wider">Visit Us</h3>
            <ul className="space-y-4 text-sm font-sans text-brand-cream/90">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 text-brand-terracotta" />
                <span>Maa Ki Dhani,<br/>Jaipur, Rajasthan, India</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-brand-terracotta" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-brand-terracotta" />
                <span>namaste@maakidhani.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif font-semibold text-brand-sand uppercase tracking-wider">Hours</h3>
            <ul className="space-y-3 text-sm font-sans text-brand-cream/90">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 flex-shrink-0 text-brand-terracotta mt-0.5" />
                <div>
                  <p className="font-medium">Everyday</p>
                  <p className="text-brand-cream/70 mt-1">11:00 AM – 11:00 PM</p>
                </div>
              </li>
            </ul>
            <div className="pt-4">
              <a href="#visit" className="inline-block px-6 py-3 bg-brand-cream text-brand-maroon text-sm font-semibold rounded-full hover:bg-white transition-colors shadow-lg text-center w-full">
                Reserve a Table
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-brand-red/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-brand-cream/60">
          <p>© {new Date().getFullYear()} Maa Ki Dhani. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-cream">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
