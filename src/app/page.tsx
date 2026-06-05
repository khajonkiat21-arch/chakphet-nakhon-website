import { AboutSection } from "@/components/sections/about-section";
import { BrandsSection } from "@/components/sections/brands-section";
import { ContactSection } from "@/components/sections/contact-section";
import { DeliverySection } from "@/components/sections/delivery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductsSection } from "@/components/sections/products-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { WarrantySection } from "@/components/sections/warranty-section";
import { FloatingLineButton } from "@/components/site/floating-line-button";
import { Header } from "@/components/site/header";
import { LocalBusinessJsonLd } from "@/components/site/local-business-json-ld";

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <BrandsSection />
        <DeliverySection />
        <ReviewsSection />
        <WarrantySection />
        <ContactSection />
      </main>
      <FloatingLineButton />
    </>
  );
}
