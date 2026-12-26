"use client";

import Image from "next/image";
import Link from "next/link";
import MagnetLines from '@/components/MagnetLines';


export default function Footer() {
  return (
    <footer className="bg-surface-footer rounded-t-[32px] p-6 md:p-12 md:pb-0 flex flex-col justify-between overflow-hidden shadow-sm">
      {/* Top Section: Logo & Nav columns */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-12">
        {/* Left: Logo & Brand Name */}
        <div className="flex items-center gap-4">
          <Image
            src="/bepelLogo.svg"
            alt="Bepel Logo"
            width={56}
            height={56}
            className="w-14 h-14 object-contain"
          />
          <span className="text-5xl pb-2 font-aftenscreen font-black tracking-tight text-deep-graphite">Bepel</span>
        </div>

        {/* Right: 4 Balanced Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 lg:gap-16 text-[14px] w-full md:w-auto">
          {/* Column 1: Team */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-deep-graphite">Team</span>
            <Link href="/services" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              About
            </Link>
            <Link href="/blog" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              Blog
            </Link>
            <Link href="/faq" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              FAQ
            </Link>
          </div>

          {/* Column 2: Products */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-deep-graphite">Products</span>
            <Link href="/products" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              All Products
            </Link>
            <Link
              href="/products/stroky"
              className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors"
            >
              Stroky
            </Link>
            <Link
              href="/products/manifestdaily"
              className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors"
            >
              ManifestDaily
            </Link>
          </div>

          {/* Column 3: Connect */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-deep-graphite">Connect</span>
            <Link href="/contact" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              Contact
            </Link>
            <a
              href="https://wa.me/919159644947?text=Hi%20Bepel%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/bepel.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors"
            >
              Instagram
            </a>
          </div>

          {/* Column 4: Legal */}
          <div className="flex flex-col gap-2.5">
            <span className="font-bold text-deep-graphite">Legal</span>
            <Link href="/privacy" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-deep-graphite/75 hover:text-deep-graphite font-medium transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Center Section: Meta copyright info */}
      <div className="mt-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[12px] text-deep-graphite/65 font-medium pt-8 border-t border-deep-graphite/5">
        <div>© 2026, Bepel. All rights reserved.</div>
        <div>Based in Madurai. Building globally.</div>
      </div>

      <div className="hidden md:block -mx-6 md:-mx-12 mt-12 overflow-hidden w-[calc(100%+3rem)] md:w-[calc(100%+6rem)]">
        <MagnetLines
          rows={7}
          columns={28}
          lineColor="#222222"
          lineWidth="2px"
          lineHeight="20px"
          baseAngle={-10}
          style={{ width: "100%", height: "200px" }}
        />
      </div>
    </footer>
  );
}
