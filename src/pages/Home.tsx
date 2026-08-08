import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Hero } from '../components/home/Hero';
import { FeaturedTopics } from '../components/home/FeaturedTopics';
import { MissionSection } from '../components/home/MissionSection';
import { InitiativesSection } from '../components/home/InitiativesSection';
import { GallerySection } from '../components/home/GallerySection';
import { LatestNews } from '../components/home/LatestNews';
import { UpcomingEvents } from '../components/home/UpcomingEvents';
import { PartnersSection } from '../components/home/PartnersSection';
import { Testimonials } from '../components/home/Testimonials';
import { NewsletterSignup } from '../components/home/NewsletterSignup';

export const Home: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Chhattisgarh Solar Business Welfare Association | Clean Energy Corporate Alliance"
        description="Chhattisgarh Solar Business Welfare Association is the official trade alliance advancing clean solar energy, storage, and grid policy across North Chhattisgarh."
      />
      
      {/* Flagship Homepage Modules */}
      <Hero />
      <FeaturedTopics />
      <MissionSection />
      <InitiativesSection />
      <GallerySection />
      <PartnersSection />
      <LatestNews />
      <UpcomingEvents />
      <Testimonials />
      <NewsletterSignup />
    </>
  );
};
