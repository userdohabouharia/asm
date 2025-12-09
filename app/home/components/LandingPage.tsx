"use client";

import React from "react";
import { ArrowRight, CheckCircle2, FileText, Plane, ShieldCheck, Clock, Star, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-[#0F392B] font-sans">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-3xl font-serif font-bold text-[#0F392B]">
                                visa<span className="text-[#D4AF37]">.ma</span>
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8 items-center">
                            <Link href="#steps" className="text-sm font-medium tracking-wide hover:text-[#D4AF37] transition-colors">STEPS</Link>
                            <Link href="#impact" className="text-sm font-medium tracking-wide hover:text-[#D4AF37] transition-colors">IMPACT</Link>
                            <Link href="#contact" className="text-sm font-medium tracking-wide hover:text-[#D4AF37] transition-colors">CONTACT</Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-[#f4f7f6] text-[#0F392B] text-xs font-semibold tracking-widest uppercase mb-6">
                            The Official Moroccan Gateway
                        </span>
                        <h1 className="text-6xl md:text-8xl font-serif font-medium leading-tight mb-6">
                            Seamless Entry to <br />
                            <span className="text-[#D4AF37] italic">Morocco</span>
                        </h1>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 font-light">
                            Experience the elegance of simplified travel. <span className="font-semibold text-[#0F392B]">Fast, Secure</span>,
                            and <span className="font-semibold text-[#0F392B]">Exclusive</span> visa processing.
                        </p>
                        <div className="mt-10 flex justify-center gap-4">
                            <button className="bg-[#0F392B] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#1a5c45] transition-all flex items-center gap-2 group shadow-lg hover:shadow-xl">
                                Get Started
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full blur-3xl" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-tl from-[#0F392B]/10 to-transparent rounded-full blur-3xl" />
                </div>
            </section>

            {/* Steps Section */}
            <section id="steps" className="py-24 bg-[#FAFAFA]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif text-[#0F392B] mb-4">The <span className="italic text-[#D4AF37]">Process</span></h2>
                        <p className="text-gray-500">Three steps to your destination. Simplified, refined, and efficient.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 text-center group"
                        >
                            <div className="w-16 h-16 mx-auto bg-[#e8f5e9] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0F392B] transition-colors">
                                <FileText className="w-8 h-8 text-[#0F392B] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Collect Passport</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Submit your passport details and required documents securely through our portal. We verify everything instantly.
                            </p>
                        </motion.div>

                        {/* Step 2 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 text-center group"
                        >
                            <div className="w-16 h-16 mx-auto bg-[#fff8e1] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4AF37] transition-colors">
                                <CheckCircle2 className="w-8 h-8 text-[#D4AF37] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Application Status</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Track your application in real-time. Receive instant notifications when your visa is approved and ready.
                            </p>
                            <button className="mt-6 text-[#D4AF37] font-medium flex items-center justify-center mx-auto hover:gap-2 transition-all">
                                Learn More <ArrowRight className="w-4 h-4 ml-1" />
                            </button>
                        </motion.div>

                        {/* Step 3 */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 text-center group"
                        >
                            <div className="w-16 h-16 mx-auto bg-[#e8f5e9] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0F392B] transition-colors">
                                <Plane className="w-8 h-8 text-[#0F392B] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-2xl font-serif mb-4">Next Steps</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Download your e-Visa, book your flight, and prepare for your arrival in Morocco with our travel guide.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Comparison Section */}
            <section id="impact" className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-serif text-[#0F392B] mb-6">
                            The <span className="text-[#0F392B] font-bold">Difference</span> is Clear
                        </h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                            Don't let bureaucracy ruin your travel plans. Experience the new standard in visa processing.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
                        {/* Before */}
                        <div className="relative group overflow-hidden rounded-3xl h-[500px] shadow-2xl">
                            <div className="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/30 transition-all z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=2670&auto=format&fit=crop"
                                alt="Stressful Paperwork"
                                className="absolute inset-0 w-full h-full object-cover filter grayscale group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 w-full p-10 z-20 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-3xl font-serif text-white mb-2">Before visa.ma</h3>
                                <p className="text-gray-300">Confusion, paperwork files, and uncertainty.</p>
                            </div>
                        </div>

                        {/* After */}
                        <div className="relative group overflow-hidden rounded-3xl h-[500px] shadow-2xl ring-1 ring-[#D4AF37]/20">
                            <div className="absolute inset-0 bg-[#0F392B]/10 z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1628133287893-6a98da5555d4?q=80&w=2670&auto=format&fit=crop"
                                alt="Professional Visa Experience"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 w-full p-10 z-20 bg-gradient-to-t from-[#0F392B]/90 to-transparent">
                                <h3 className="text-3xl font-serif text-white mb-2 flex items-center gap-3">
                                    With visa.ma <CheckCircle2 className="text-[#D4AF37] w-6 h-6" />
                                </h3>
                                <p className="text-gray-100">Confirmed. Fast. Professional.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer id="contact" className="bg-[#0F392B] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-center text-center">
                        <div className="mb-8">
                            <span className="text-4xl font-serif font-bold text-white">
                                visa<span className="text-[#D4AF37]">.ma</span>
                            </span>
                        </div>
                        <p className="text-[#D4AF37] tracking-widest text-sm font-medium mb-10 uppercase">
                            The Gold Standard of Travel
                        </p>

                        <div className="flex gap-6 mb-16">
                            <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0F392B] transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0F392B] transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0F392B] transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-[#0F392B] transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>

                        <div className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                            <p>© 2025 VISA.MA LUXURY SERVICES</p>
                            <div className="flex gap-6 mt-4 md:mt-0">
                                <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
                                <a href="#" className="hover:text-white transition-colors">TERMS</a>
                            </div>
                            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="mt-4 md:mt-0 hover:text-white transition-colors flex items-center gap-2">
                                Back to Top <ArrowRight className="w-4 h-4 -rotate-90" />
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
