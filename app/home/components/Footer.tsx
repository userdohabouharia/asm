"use client";

import React from "react";
import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#051811] text-white pt-20 pb-10 overflow-hidden border-t border-[#D4AF37]/20">
      {/* Wave Animation Background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-0 transform -translate-y-[99%]">
        <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-3.93,82.75,13.88,143.51,45.54,143.51,45.54,0,0,14.61,7.03,51.81,11.53,50,6.05,108-5.18,108-5.18V120H0V95.8C0,95.8,77.56,76.53,161.42,75.25,245.29,74,321.39,56.44,321.39,56.44Z" className="fill-[#051811] opacity-30"></path>
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45,3.93-57.84,14.23-114,33.09-172,41.86-80,12.08-160,1.25-160,1.25V120h960V96.86C985.66,96.86,985.66,92.83,985.66,92.83Z" className="fill-[#051811] opacity-50"></path>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-3.93,82.75,13.88,143.51,45.54,143.51,45.54,0,0,14.61,7.03,51.81,11.53,50,6.05,108-5.18,108-5.18V0H0V56.44Z" className="fill-transparent"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#051811] font-bold text-xl">
                v
              </div>
              <span className="text-2xl font-serif font-bold tracking-wide">VISA.MA</span>
            </Link>
            <p className="text-gray-400 leading-relaxed font-light">
              Simplifying your journey to the Kingdom of Morocco with premium, expedited visa processing.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Process", "Eligibility", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Disclaimer"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-6 uppercase tracking-wider text-sm">Connect</h4>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#051811] transition-all hover:-translate-y-1">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2025 VISA.MA Luxury Services. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[#D4AF37] text-sm hover:text-white transition-colors"
          >
            Back to Top <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
