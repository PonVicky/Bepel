"use client";

import React from "react";
import Navbar from "@/components/NavBar";
import Hero from "@/components/landing/Hero";
import ChaosStickyTrack from "@/components/chaos/ChaosStickyTrack";
import WhatWeDo from "@/components/landing/WhatWeDo";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FFFDF5] text-black selection:bg-[#FF00FF] selection:text-[#FFFF00]">
      <Navbar />
      <Hero />
      <ChaosStickyTrack />
      <WhatWeDo />
      <Footer />
    </main>
  );
}
