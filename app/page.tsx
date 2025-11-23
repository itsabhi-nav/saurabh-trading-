import { Hero } from "@/components/hero/Hero";
import { ServicesGrid } from "@/components/shared/ServicesGrid";
import { CategoryGrid } from "@/components/shared/CategoryGrid";
import { BrandMarquee } from "@/components/shared/BrandMarquee";
import { BestDeals } from "@/components/shared/BestDeals";
import { SpecialOffer } from "@/components/shared/SpecialOffer";
import { Testimonials } from "@/components/shared/Testimonials";
import { EnquiryCTA } from "@/components/shared/EnquiryCTA";
import { NotificationBanner } from "@/components/shared/NotificationBanner";
import { FloatingWhatsAppButton } from "@/components/shared/FloatingWhatsAppButton";
import { PageTransitionWrapper } from "@/components/shared/PageTransitionWrapper";
import { BentoGrid } from "@/components/home/BentoGrid";
import { HolographicCore } from "@/components/three/HolographicCore";
import { SmartphoneShowcase } from "@/components/three/SmartphoneShowcase";

export default function Home() {
  return (
    <PageTransitionWrapper>
      <NotificationBanner />
      <Hero />
      <BrandMarquee />
      <BentoGrid />
      <HolographicCore />
      <ServicesGrid />
      <SmartphoneShowcase />
      <CategoryGrid />
      <BestDeals />
      <SpecialOffer />
      <Testimonials />
      <EnquiryCTA />
      <FloatingWhatsAppButton />
    </PageTransitionWrapper>
  );
}
