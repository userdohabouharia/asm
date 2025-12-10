"use client";

import React, { useRef } from "react";
import { CheckCircle2, FileText, Plane, Star, ShieldCheck, Globe, Luggage } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Footer from "./Footer";
import { useEffect } from "react";

// Animation Variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

// Floating Words Variant - NOW BRIGHTER & GLOWING
const floatWord = {
    animate: {
        y: [0, -30, 0],
        opacity: [0.1, 0.4, 0.1], // Increased opacity significantly
        textShadow: [
            "0 0 20px rgba(212,175,55,0.1)",
            "0 0 50px rgba(212,175,55,0.4)",
            "0 0 20px rgba(212,175,55,0.1)"
        ],
        transition: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

const CursorPlane = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    // Rotate based on movement could be complex, keeping it simple for now or just fixed tilt
    const rotate = useSpring(0, { stiffness: 50, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX - 24); // Center offset
            mouseY.set(e.clientY - 24);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            style={{ x: springX, y: springY }}
            className="fixed top-0 left-0 z-50 pointer-events-none hidden md:block"
        >
            <Plane className="w-12 h-12 text-[#D4AF37] opacity-80 rotate-45 drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" fill="rgba(212,175,55,0.2)" />
        </motion.div>
    );
};

export default function LandingPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
    const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div ref={containerRef} className="min-h-screen bg-[#051811] text-white font-sans selection:bg-[#D4AF37] selection:text-[#051811] overflow-hidden">

            {/* GLOBAL FLUID & AVIATION BACKGROUND */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Base darkening layer */}
                <div className="absolute inset-0 bg-[#051811]/80 z-10" />

                {/* 1. FLUID ORBS LAYER (Lenis Style) */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        x: [0, 100, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-[#0F392B] rounded-full mix-blend-screen filter blur-[100px] opacity-60"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        rotate: [0, -60, 0],
                        x: [0, -100, 0],
                        y: [0, 100, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-[#1a5c45] rounded-full mix-blend-screen filter blur-[100px] opacity-50"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 50, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] bg-[#D4AF37] rounded-full mix-blend-screen filter blur-[120px] opacity-30 animate-pulse"
                />

                {/* 2. AVIATION & TRAVEL LAYER -- "Extraordinary" & "Fancy" */}
                <div className="absolute inset-0 z-15">
                    {/* Flight Path Gradient Curve - Brighter Stroke */}
                    <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="gradientPath" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="transparent" />
                                <stop offset="50%" stopColor="#D4AF37" />
                                <stop offset="100%" stopColor="transparent" />
                            </linearGradient>
                        </defs>
                        <motion.path
                            d="M -100,400 Q 600,0 2000,300"
                            fill="none"
                            stroke="url(#gradientPath)"
                            strokeWidth="3"
                            strokeDasharray="10 10"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.6 }} // Higher opacity
                            transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
                        />
                    </svg>

                    {/* HERO PLANE - Golden & Glowing */}
                    <motion.div
                        className="absolute"
                        initial={{ x: "-10vw", y: "45vh", rotate: -15, opacity: 0, scale: 0.8 }}
                        animate={{ x: "110vw", y: "15vh", rotate: 0, opacity: [0, 1, 1, 0], scale: 1.2 }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    >
                        <Plane className="w-64 h-64 text-[#D4AF37] opacity-20 drop-shadow-[0_0_50px_rgba(212,175,55,0.8)]" strokeWidth={1} fill="rgba(212,175,55,0.1)" />
                    </motion.div>

                    {/* FLOATING CONCEPTS - FANCY GLOWING TEXT */}
                    <motion.div
                        className="absolute top-[18%] left-[8%] font-serif text-7xl text-[#D4AF37]/30 font-bold tracking-widest pointer-events-none select-none blur-[1px]"
                        variants={floatWord} animate="animate"
                    >
                        VOYAGE
                    </motion.div>
                    <motion.div
                        className="absolute top-[45%] right-[2%] font-serif text-9xl text-[#D4AF37]/20 font-bold tracking-tighter pointer-events-none select-none blur-[2px]"
                        variants={floatWord} animate="animate" style={{ transitionDelay: "1s" }}
                    >
                        PASSPORT
                    </motion.div>
                    <motion.div
                        className="absolute bottom-[25%] left-[20%] font-serif text-6xl text-white/20 italic pointer-events-none select-none blur-[1px]"
                        variants={floatWord} animate="animate" style={{ transitionDelay: "2s" }}
                    >
                        Facilité
                    </motion.div>

                    {/* Floating Icons with Glow */}
                    <motion.div
                        className="absolute top-[25%] right-[20%]"
                        animate={{ rotate: 360, y: [0, -30, 0] }}
                        transition={{ rotate: { duration: 60, ease: "linear", repeat: Infinity }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
                    >
                        <Globe className="w-32 h-32 text-[#D4AF37] opacity-20 drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]" />
                    </motion.div>
                    <motion.div
                        className="absolute bottom-[10%] left-[5%]"
                        animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Luggage className="w-24 h-24 text-white opacity-10 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" />
                    </motion.div>
                </div>

                {/* 3. FANCY PARTICLES (Gold Dust) */}
                <div className="absolute inset-0 z-15 pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`
                            }}
                            animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
                            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
                        />
                    ))}
                </div>

                {/* 4. NOISE TEXTURE */}
                <div className="absolute inset-0 z-20 opacity-[0.06]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />

                {/* 5. INTERACTIVE MOUSE PLANE */}
                <CursorPlane />
            </div>

            {/* HERO SECTION */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        style={{ y: heroY, opacity: opacityHero }}
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        {/* Crown/Identity */}
                        <motion.div variants={fadeInUp} className="flex justify-center mb-6">
                            <div className="px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 backdrop-blur-md flex items-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                                <span className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase">Kingdom of Morocco</span>
                            </div>
                        </motion.div>

                        {/* Main Headline */}
                        <motion.h1
                            variants={fadeInUp}
                            className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-tight mb-8 drop-shadow-2xl"
                        >
                            <span className="block bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">Seamless</span>
                            <span className="block italic text-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.4)] font-light">Entry</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="mt-6 max-w-2xl mx-auto text-xl text-gray-300 font-light leading-relaxed"
                        >
                            The official gateway to Morocco.
                            <span className="text-white font-medium"> Premium Visa Processing</span> for the discerning traveler.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* STEPS SECTION */}
            <section id="steps" className="py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">The <span className="text-[#D4AF37] italic">Royal</span> Process</h2>
                        <div className="w-24 h-1 bg-[#D4AF37] mx-auto rounded-full shadow-[0_0_20px_rgba(212,175,55,0.5)]" />
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: FileText, title: "Submit", desc: "Securely upload your documents to the royal portal." },
                            { icon: ShieldCheck, title: "Verify", desc: "Our officers verify your eligibility instantly." },
                            { icon: Plane, title: "Travel", desc: "Receive your e-Visa and embark on your journey." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                whileHover={{ y: -10 }}
                                className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-3xl group hover:bg-[#0F392B]/50 hover:border-[#D4AF37]/30 transition-all duration-300 shadow-lg"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8a6e1e] flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform">
                                    <item.icon className="w-8 h-8 text-[#051811]" />
                                </div>
                                <h3 className="text-2xl font-serif text-white mb-4">{item.title}</h3>
                                <p className="text-white/60 leading-relaxed font-light">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* COMPARISON SECTION */}
            <section id="impact" className="py-32 bg-[#081e15] relative overflow-hidden text-center md:text-left">
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
                                Leave the <span className="text-gray-500 line-through decoration-[#D4AF37]">chaos</span> behind. <br />
                                Embrace <span className="text-[#D4AF37]">Excellence</span>.
                            </h2>
                            <p className="text-xl text-gray-400 font-light mb-10">
                                Traditional visa processes are outdated. We have reimagined the entry experience to match the beauty of Morocco itself.
                            </p>

                            <ul className="space-y-6">
                                {[
                                    "Accelerated processing times (Under 24h)",
                                    "Dedicated 24/7 VIP Support",
                                    "Secure, encrypted document handling"
                                ].map((feat, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 + (i * 0.1) }}
                                        className="flex items-center gap-4 text-white/80"
                                    >
                                        <CheckCircle2 className="text-[#D4AF37] w-6 h-6 flex-shrink-0" />
                                        <span>{feat}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Image Comparison Card */}
                        <motion.div
                            initial={{ opacity: 0, rotate: 5 }}
                            whileInView={{ opacity: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-[#D4AF37] rounded-[40px] rotate-6 opacity-20 blur-xl"></div>
                            <div className="relative bg-[#0F392B] border border-[#D4AF37]/20 rounded-[40px] p-2 overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?q=80&w=2670&auto=format&fit=crop"
                                    alt="Luxury Travel"
                                    className="rounded-[32px] w-full object-cover h-[500px]"
                                />

                                {/* Floating Badge */}
                                <div className="absolute bottom-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl max-w-xs shadow-xl min-w-[200px]">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#051811] font-bold shrink-0">
                                            <CheckCircle2 />
                                        </div>
                                        <div>
                                            <p className="text-xs text-white/60 uppercase tracking-widest">Status</p>
                                            <p className="text-white font-serif text-xl">Approved</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Normal Footer */}
            <Footer />
        </div>
    );
}
