import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { ProductSection } from "@/components/sections/ProductSection";

export default function Home() {
  return (
    <>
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
