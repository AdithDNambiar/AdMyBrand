"use client";

import dynamic from "next/dynamic";

// Dynamically import all components with SSR disabled
const Hero = dynamic(() => import("../../components/Hero"), { ssr: false });
const Features = dynamic(() => import("../../components/Features"), { ssr: false });
const Pricing = dynamic(() => import("../../components/Pricing"), { ssr: false });
const PricingCalculator = dynamic(() => import("../../components/PricingCalculator"), { ssr: false });
const DemoVideo = dynamic(() => import("../../components/DemoVideo"), { ssr: false });
const Testimonials = dynamic(() => import("../../components/Testimonials"), { ssr: false });
const FAQ = dynamic(() => import("../../components/FAQ"), { ssr: false });
const Contact = dynamic(() => import("../../components/Contact"), { ssr: false });
const Footer = dynamic(() => import("../../components/Footer"), { ssr: false });
const Blog = dynamic(() => import("../../components/Blog"), { ssr: false });

export default function Home() {
  return (
    <main className="text-white">
      {/* Top Section with Gradient */}
      <section className="bg-gradient-to-b from-[#091e34] to-black">
        <Hero />
      </section>

      {/* Alternating Sections */}
      <section className="bg-[#0d1b2a]">
        <Features />
      </section>

      <section className="bg-black">
        <Pricing />
      </section>

      <section className="bg-[#0d1b2a]">
        <PricingCalculator />
      </section>

      <section className="bg-black">
        <DemoVideo />
      </section>

      <section className="bg-[#0d1b2a]">
        <Testimonials />
      </section>

      <section className="bg-black">
        <FAQ />
      </section>

      <section className="bg-[#0d1b2a]">
        <Blog />
      </section>

      <section className="bg-[#0d1b2a]">
        <Contact />
      </section>

      <section className="bg-black">
        <Footer />
      </section>
    </main>
  );
}
