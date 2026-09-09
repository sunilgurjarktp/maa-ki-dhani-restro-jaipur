export function CulturalExperience() {
  return (
    <section id="culture" className="relative w-full overflow-hidden bg-brand-hero-primary">
      <div className="w-full relative flex justify-center items-center isolate">
        
        {/* Main Background Image */}
        <img 
          src="/images/third_sections.png" 
          alt="Maa Ki Dhani Cultural Experience" 
          className="w-full h-auto object-contain block"
          loading="lazy"
        />

        {/* 
          Overlaid Images (Left side collage)
          Using percentage-based positioning relative to the wrapper so they perfectly lock to the background
          as it scales across different screen sizes. 
        */}
        
        {/* Top Left Image */}
        <div 
          className="absolute left-[6%] top-[12%] w-[20%] aspect-square z-10 rotate-[-4deg]
                     border-[clamp(3px,1vw,8px)] border-[#fffdf9] bg-[#ddd] rounded-lg sm:rounded-xl 
                     shadow-[0_clamp(10px,2vw,24px)_clamp(20px,4vw,70px)_rgba(66,44,30,0.25)] overflow-hidden
                     hover:rotate-0 hover:scale-[1.02] transition-all duration-500 ease-out"
        >
          <img 
            src="/images/food_1.jpg" 
            alt="Traditional Dish 1" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Bottom Left Image */}
        <div 
          className="absolute left-[18%] top-[40%] w-[22%] aspect-square z-20 rotate-[3deg]
                     border-[clamp(3px,1vw,8px)] border-[#fffdf9] bg-[#ddd] rounded-lg sm:rounded-xl 
                     shadow-[0_clamp(10px,2vw,24px)_clamp(20px,4vw,70px)_rgba(66,44,30,0.3)] overflow-hidden
                     hover:rotate-0 hover:scale-[1.02] transition-all duration-500 ease-out"
        >
          <img 
            src="/images/food_2.jpg" 
            alt="Traditional Dish 2" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}
