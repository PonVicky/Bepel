import Navbar from "@/components/NavBar";
import Hero from "@/components/landing/Hero";
import ChaosStickyTrack from "@/components/chaos/ChaosStickyTrack";
import WhatWeDo from "@/components/landing/WhatWeDo";
import AboutBepel from "@/components/landing/AboutBepel";
import Services from "@/components/landing/Services";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFFDF5] text-black selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />
      <Hero />
      <ChaosStickyTrack />
      <WhatWeDo />
      <AboutBepel />
      <Services />
      <Footer />
    </main>
  );
}
