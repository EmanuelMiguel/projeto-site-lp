import FAQs from '@/components/faqs-section-three';
import Features from '@/components/features-4';
import FooterSection from '@/components/footer';
import HeroSection from '@/components/hero-section';
import Pricing from '@/components/pricing';
import StatsSection from '@/components/stats';
import TestimonialSection from '@/components/testimonials-two';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <Features />
      <Pricing />
      <TestimonialSection />
      <FAQs />
      <FooterSection />
    </main>
  );
}
