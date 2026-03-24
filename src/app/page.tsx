import Hero from "@/components/EpicHero";
import Services from "@/components/Services";
import TheGuild from "@/components/TheGuild";
import Treasury from "@/components/Treasury";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import WhatsAppFloating from "@/components/WhatsAppFloating";
import Navbar from "@/components/Navbar";
import TransformationSlider from "@/components/TransformationSlider";
import DesignProcess from "@/components/DesignProcess";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import TrustBadges from "@/components/TrustBadges";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* ── Global Effects ── */}
      <div className="marble-overlay fixed inset-0 pointer-events-none z-0" />

      {/* ── Desktop Navigation ── */}
      <Navbar />

      {/* ── Sections ── */}
      <section id="hero">
        <Hero />
      </section>

      <TrustBadges />

      <section id="transformation">
        <TransformationSlider />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="process">
        <DesignProcess />
      </section>

      <section id="about">
        <TheGuild />
      </section>

      <section id="portfolio">
        <Treasury />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Mobile Sticky CTA ── */}
      <StickyCTA />

      {/* ── WhatsApp Floating ── */}
      <WhatsAppFloating />
    </main>
  );
}
