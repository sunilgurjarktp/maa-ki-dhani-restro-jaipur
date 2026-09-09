"use client";

import { motion } from "framer-motion";

export function BrandIntroduction() {
  return (
    <section 
      id="about" 
      className="relative isolate overflow-hidden py-[clamp(54px,8vw,112px)] px-4 sm:px-6 z-0"
      style={{
        background: `radial-gradient(circle at 8% 15%, rgba(199,148,61,.10), transparent 27%),
                     radial-gradient(circle at 92% 85%, rgba(169,96,63,.09), transparent 28%),
                     linear-gradient(135deg, #fffdf8 0%, #f8f0e3 48%, #fffaf1 100%)`
      }}
    >
      {/* Decorative Circles */}
      <div 
        className="absolute -z-10 w-[330px] h-[330px] border border-[#a9603f22] rounded-full pointer-events-none -left-[190px] top-[14%]"
        style={{ boxShadow: "0 0 0 35px rgba(169,96,63,.025), 0 0 0 70px rgba(169,96,63,.02)" }}
      />
      <div 
        className="absolute -z-10 w-[330px] h-[330px] border border-[#c7943d22] rounded-full pointer-events-none -right-[210px] bottom-[7%]"
        style={{ boxShadow: "0 0 0 35px rgba(199,148,61,.025), 0 0 0 70px rgba(199,148,61,.02)" }}
      />

      <div className="w-full max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-[clamp(42px,6vw,92px)] items-center">
          
          {/* Left Content (Copy) */}
          <motion.div 
            className="w-full max-w-[760px] lg:max-w-[590px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2.5 text-[#a9603f] text-[12px] font-bold tracking-[0.19em] uppercase mb-[18px]">
              <div className="w-[38px] h-px bg-[#c7943d]" />
              Rajasthani Hospitality
            </div>

            <h2 className="m-0 text-[clamp(36px,4.2vw,64px)] leading-[1.13] tracking-[-0.025em] text-[#733c32]" style={{ fontFamily: '"Noto Serif Devanagari", "Yatra One", serif' }}>
              राजस्थानी परंपराओं की <span className="text-[#a9603f]">गरिमा</span>,<br/>
              दिल से की गई मेहमाननवाज़ी
            </h2>

            <p className="mt-6 text-[clamp(16px,1.7vw,21px)] leading-[1.8] lg:leading-[1.9] text-[#5c5047]" style={{ fontFamily: '"Noto Serif Devanagari", "Yatra One", serif' }}>
              आत्मीय माहौल, लोक-संस्कृति की गर्माहट और राजस्थानी अंदाज़ की खूबसूरत
              झलक के साथ हम आपका इंतज़ार कर रहे हैं।
            </p>

            <div className="w-full h-px my-7 bg-gradient-to-r from-[rgba(115,60,50,.16)] to-transparent" />

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-[9px] py-2.5 px-3.5 border border-[rgba(115,60,50,.16)] rounded-full bg-[rgba(255,253,249,.7)] text-[#604f45] text-[13px] font-semibold">
                <i className="w-[7px] h-[7px] rounded-full bg-[#c7943d] shadow-[0_0_0_4px_rgba(199,148,61,.12)]" />
                लोक-संस्कृति
              </span>
              <span className="inline-flex items-center gap-[9px] py-2.5 px-3.5 border border-[rgba(115,60,50,.16)] rounded-full bg-[rgba(255,253,249,.7)] text-[#604f45] text-[13px] font-semibold">
                <i className="w-[7px] h-[7px] rounded-full bg-[#c7943d] shadow-[0_0_0_4px_rgba(199,148,61,.12)]" />
                आत्मीय स्वागत
              </span>
              <span className="inline-flex items-center gap-[9px] py-2.5 px-3.5 border border-[rgba(115,60,50,.16)] rounded-full bg-[rgba(255,253,249,.7)] text-[#604f45] text-[13px] font-semibold">
                <i className="w-[7px] h-[7px] rounded-full bg-[#c7943d] shadow-[0_0_0_4px_rgba(199,148,61,.12)]" />
                राजस्थानी माहौल
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mt-[30px] w-full">
              <a href="#reserve" className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-5 rounded-xl font-bold text-[14px] text-[#fffaf3] bg-[#733c32] shadow-[0_12px_28px_rgba(115,60,50,.18)] hover:-translate-y-0.5 hover:bg-[#603229] transition-all duration-300">
                अपना अनुभव बुक करें
              </a>
              <a href="#menu" className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-5 rounded-xl font-bold text-[14px] text-[#733c32] border border-[rgba(115,60,50,.16)] bg-[rgba(255,255,255,.58)] hover:-translate-y-0.5 hover:border-[rgba(115,60,50,.35)] transition-all duration-300">
                हमारा मेन्यू देखें
              </a>
            </div>
          </motion.div>

          {/* Right Content (Visuals) */}
          <motion.div 
            className="relative min-h-[455px] md:min-h-[560px] lg:min-h-[620px] max-w-[760px] w-full mx-auto lg:mx-0"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute z-10 right-[2px] sm:right-[18px] top-0 flex items-center gap-[9px] py-[9px] px-[12px] sm:py-[11px] sm:px-[15px] border border-[rgba(115,60,50,.14)] rounded-full bg-[rgba(255,253,249,.92)] backdrop-blur-[10px] text-[#733c32] shadow-[0_10px_30px_rgba(66,44,30,.08)] text-[11px] sm:text-[12px] font-bold">
              <span className="text-[#c7943d] text-[15px] leading-none">✦</span>
              परंपरा • अपनापन • स्वाद
            </div>

            <figure className="absolute overflow-hidden border-[5px] sm:border-[8px] border-[rgba(255,253,249,.9)] bg-[#ddd] shadow-[0_24px_70px_rgba(66,44,30,.13)] inset-[30px_0_42px_38px] sm:inset-[34px_0_58px_82px] rounded-[22px_22px_22px_45px] sm:rounded-[28px_28px_28px_72px] rotate-[1.2deg] z-[1]">
              <img 
                src="/images/rajasthani-evening.jpg"
                alt="राजस्थानी आतिथ्य"
                className="block w-full h-full object-cover object-[58%_55%]"
              />
            </figure>

            <figure className="absolute overflow-hidden border-[5px] sm:border-[8px] border-[rgba(255,253,249,.9)] bg-[#ddd] shadow-[0_24px_70px_rgba(66,44,30,.13)] left-0 bottom-0 w-[47%] h-[44%] sm:w-[45%] sm:h-[48%] rounded-[18px_36px_18px_18px] sm:rounded-[26px_60px_26px_26px] -rotate-[3deg] z-[2]">
              <img 
                src="/images/rajasthani-day.jpg"
                alt="ऊँट का दिन के समय दृश्य"
                className="block w-full h-full object-cover object-[47%_48%]"
              />
            </figure>

            <div 
              className="absolute right-[-3px] bottom-0 sm:bottom-[16px] w-[86px] h-[86px] sm:w-[128px] sm:h-[128px] rounded-full opacity-70 z-0"
              style={{
                background: `radial-gradient(circle, #fffdf9 0 31%, transparent 32%),
                             repeating-conic-gradient(from 0deg, rgba(169,96,63,.28) 0 8deg, transparent 8deg 18deg)`
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
