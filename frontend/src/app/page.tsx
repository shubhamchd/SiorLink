import PageTransition from "@/components/PageTransition";

import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ProductPreview from "@/components/landing/ProductPreview";
import TrustedCompanies from "@/components/landing/TrustedCompanies";
import Features from "@/components/landing/Features";
import DashboardShowcase from "@/components/landing/DashboardShowcase";
import Pricing from "@/components/landing/Pricing";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <PageTransition>
      <div className="landing-shell">
        <Navbar />
        <Hero />
        <ProductPreview />
        <TrustedCompanies />
        <Features />
        <DashboardShowcase />
        <Pricing />
        <CTA />
        <Footer />
      </div>
    </PageTransition>
  );
}
