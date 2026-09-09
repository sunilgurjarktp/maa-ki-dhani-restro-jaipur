import Image from "next/image";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-brand-hero-primary">
      {/* 
        Responsive Hero Posters 
        Using Next.js Image for optimization, with priority=true for fast LCP loading.
      */}
      
      {/* Desktop Poster (Visible on medium screens and larger) */}
      <div className="hidden md:block w-full h-auto relative">
        <Image 
          src="/images/hero_desktop.png"
          alt="Maa Ki Dhani Hero"
          width={1920}
          height={1080}
          className="w-full h-auto object-cover"
          priority
          quality={90}
        />
      </div>

      {/* Mobile Poster (Visible only on small screens) */}
      <div className="block md:hidden w-full h-auto relative">
        <Image 
          src="/images/hero_mobile.png"
          alt="Maa Ki Dhani Hero Mobile"
          width={720}
          height={1280}
          className="w-full h-auto object-cover"
          priority
          quality={90}
        />
      </div>

    </section>
  );
}
