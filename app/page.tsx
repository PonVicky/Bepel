import Navbar from "@/components/NavBar";
import Hero from "@/components/landing/Hero";
import WhatWeDo from "@/components/landing/WhatWeDo";
import AboutBepel from "@/components/landing/AboutBepel";
import FeaturedWebsites from "@/components/landing/FeaturedWebsites";
import Products from "@/components/landing/Products";
import Footer from "@/components/landing/Footer";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas-white selection:bg-deep-graphite selection:text-canvas-white flex flex-col">
      <LoadingScreen />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <WhatWeDo />
        <AboutBepel />
        <FeaturedWebsites />
        <Products />
      </main>
      <Footer />
    </div>
  );
}
