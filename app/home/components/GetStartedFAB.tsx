"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Plane } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export default function GetStartedFAB() {
    const { scrollY } = useScroll();
    const [isCondensed, setIsCondensed] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Trigger change roughly when scrolling past the Hero section (height ~800px)
        // and revert when hitting the third section (height ~1600px) or bottom
        if (latest > 700 && latest < 1800) {
            if (!isCondensed) setIsCondensed(true);
        } else {
            if (isCondensed) setIsCondensed(false);
        }
    });

    return (
        <div className="fixed bottom-8 right-8 z-[1000] pointer-events-none">
            <AnimatePresence mode="wait">
                {isCondensed ? (
                    /* CIRCLE VARIANT (PAGE 2) */
                    <motion.div
                        key="circle"
                        initial={{ opacity: 0, scale: 0.5, rotate: 180 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.5, rotate: -180 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="pointer-events-auto"
                    >
                        <Link href="#steps" className="group flex items-center justify-center w-16 h-16 bg-[#D4AF37] text-[#051811] rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.8)] transition-all transform hover:scale-110">
                            {/* Plane Icon looking like it's taking off */}
                            <Plane className="w-8 h-8 -rotate-45" strokeWidth={2.5} />
                        </Link>
                    </motion.div>
                ) : (
                    /* PILL VARIANT (PAGE 1 & 3) */
                    <motion.div
                        key="pill"
                        initial={{ opacity: 0, scale: 0.5, width: 50 }}
                        animate={{ opacity: 1, scale: 1, width: "auto" }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="pointer-events-auto"
                    >
                        <Link href="#steps" className="group relative flex items-center gap-3 px-6 py-4 bg-[#D4AF37] text-[#051811] rounded-full font-bold text-lg shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.6)] transition-all transform hover:-translate-y-1 hover:scale-105 active:scale-95 whitespace-nowrap">

                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 rounded-full overflow-hidden">
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
                                    animate={{ x: ["-100%", "200%"] }}
                                    transition={{ repeat: Infinity, duration: 2, repeatDelay: 3, ease: "easeInOut" }}
                                />
                            </div>

                            <Sparkles className="w-5 h-5 fill-[#051811] animate-pulse" />
                            <span className="relative z-10">Get Started</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
