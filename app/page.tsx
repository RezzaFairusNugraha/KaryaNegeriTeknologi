import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { ProductSection } from "@/components/sections/ProductSection";
import { company } from "@/lib/company";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <Navbar />
      <Hero />
      <main>
        <AboutSection />
        <ProductSection />
        <PrinciplesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
