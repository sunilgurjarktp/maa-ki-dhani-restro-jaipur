"use client";

import { useState } from "react";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OpeningExperience } from "@/components/opening/OpeningExperience";
import { Hero } from "@/components/home/Hero";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { CulturalExperience } from "@/components/home/CulturalExperience";
import { FoodShowcase } from "@/components/home/FoodShowcase";
import { ThaliFeature } from "@/components/home/ThaliFeature";
import { DhaniExperience } from "@/components/home/DhaniExperience";
import { CultureStory } from "@/components/home/CultureStory";
import { Gallery } from "@/components/home/Gallery";
import { VisitSection } from "@/components/home/VisitSection";
import { RajasthaniDivider } from "@/components/ui/RajasthaniDivider";
import { RestaurantStorySection } from "@/components/home/RestaurantStorySection";
import { FifthSectionImage } from "@/components/home/FifthSectionImage";

export default function Home() {
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <SmoothScroll>
      {!hasOpened && (
        <OpeningExperience onComplete={() => setHasOpened(true)} />
      )}
      
      {/* 
        We render the rest of the site immediately but it will be hidden behind 
        the fixed OpeningExperience until it completes and unmounts. 
      */}
      <main className="min-h-screen">
        <Navbar />
        
        <Hero />
        <div className="w-full bg-brand-hero-primary text-brand-maroon/60 pt-2 pb-6">
          <RajasthaniDivider variant="floral" />
        </div>
        
        <RestaurantStorySection />
        <div className="w-full bg-[#E7B957] text-brand-terracotta/70 pt-2 pb-6">
          <RajasthaniDivider variant="leaf" />
        </div>
        

        
        <CulturalExperience />
        <div className="w-full bg-brand-hero-primary text-brand-maroon/60 pt-4 pb-6">
          <RajasthaniDivider variant="paisley" />
        </div>
        
        <FoodShowcase />
        <div className="w-full bg-brand-hero-primary text-brand-maroon/70 pt-4 pb-8">
          <RajasthaniDivider variant="leaf" />
        </div>
        
        <ThaliFeature />
        <div className="w-full bg-brand-maroon text-brand-sand/60 pt-4 pb-6">
          <RajasthaniDivider variant="dhani" />
        </div>
        
        <FifthSectionImage />
        <div className="w-full bg-brand-hero-primary text-brand-maroon/70 pt-4 pb-6">
          <RajasthaniDivider variant="paisley" />
        </div>
        
        <DhaniExperience />
        <div className="w-full bg-brand-sand text-brand-terracotta/70 pt-4 pb-6">
          <RajasthaniDivider variant="folk" />
        </div>
        
        <CultureStory />
        <div className="w-full bg-brand-cream text-brand-maroon/60 pt-4 pb-6">
          <RajasthaniDivider variant="floral" />
        </div>
        
        <Gallery />
        <div className="w-full bg-brand-hero-primary text-brand-maroon/70 pt-4 pb-6">
          <RajasthaniDivider variant="minimal" />
        </div>
        
        <VisitSection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
