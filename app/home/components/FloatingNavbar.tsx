"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, Mail, BookOpen, ArrowRight, Sparkles } from "lucide-react";

const navItems = [
    { name: "Home", url: "/home", icon: Home },
    { name: "Blog", url: "#blog", icon: BookOpen },
    { name: "Contact", url: "#contact", icon: Mail },
];

// Magnetic Component Helper
function Magnetic({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const position = { x: useMotionValue(0), y: useMotionValue(0) };

    const handleMouse = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        position.x.set(middleX * 0.1); // Magnetic strength
        position.y.set(middleY * 0.1);
    }

    const reset = () => {
        position.x.set(0);
        position.y.set(0);
    }

    const { x, y } = position;
    return (
        <motion.div
            style={{ x, y }}
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        >
            {children}
        </motion.div>
    )
}

export default function FloatingNavbar() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // 3D Tilt Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize mouse position (-1 to 1) based on window center
            const xPct = (e.clientX / window.innerWidth - 0.5) * 2;
            const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
            mouseX.set(xPct);
            mouseY.set(yPct);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    const rotateX = useSpring(useTransform(mouseY, [-1, 1], [5, -5]), { stiffness: 300, damping: 30 }); // Tilt up/down
    const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-5, 5]), { stiffness: 300, damping: 30 }); // Tilt left/right


    return (
        <div className="fixed top-8 inset-x-0 mx-auto z-[99999] flex justify-center items-center pointer-events-none perspective-[1200px]">
            <motion.div
                initial={{ y: -200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformStyle: "preserve-3d"
                }}
                className="pointer-events-auto relative group"
            >
                {/* Glowing Aura Behind */}
                <div className="absolute -inset-4 bg-gradient-to-r from-white/0 via-white/40 to-white/0 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Main Glass Pill */}
                <div
                    className="relative flex items-center gap-6 p-2 pl-8 pr-2 rounded-full border border-white/80 overflow-hidden"
                    style={{
                        background: "rgba(255, 255, 255, 0.75)",
                        backdropFilter: "blur(30px) saturate(160%)",
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15), inset 0 0 0 2px rgba(255,255,255,0.5)",
                        minWidth: "680px",
                        justifyContent: "space-between"
                    }}
                >
                    {/* Animated Border Gradient */}
                    <div className="absolute inset-0 p-[1px] rounded-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent -z-10 animate-spin-slow opacity-50" />

                    {/* Brand Logo - Magnetic & 3D */}
                    <Magnetic>
                        <div className="cursor-pointer flex items-center gap-3">
                            <div className="relative w-10 h-10 bg-gradient-to-br from-[#0F392B] to-[#1a5c45] rounded-full flex items-center justify-center shadow-lg">
                                <Sparkles className="text-[#D4AF37] w-5 h-5 fill-[#D4AF37] animate-pulse" />
                            </div>
                            <span className="font-serif font-black text-2xl tracking-wide text-[#0F392B]">
                                visa<span className="text-[#D4AF37]">.ma</span>
                            </span>
                        </div>
                    </Magnetic>

                    {/* Navigation Items - Magnetic */}
                    <div className="flex items-center gap-2 bg-white/40 rounded-full p-1.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] border border-white/50">
                        {navItems.map((item, index) => (
                            <Magnetic key={item.name}>
                                <Link
                                    href={item.url}
                                    className="relative flex items-center justify-center px-6 py-2.5 rounded-full text-base font-bold transition-all outline-none"
                                    style={{
                                        color: hoveredIndex === index ? "#0F392B" : "rgba(15, 57, 43, 0.6)",
                                    }}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    <AnimatePresence>
                                        {hoveredIndex === index && (
                                            <motion.span
                                                className="absolute inset-0 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white"
                                                layoutId="hoverBackground"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.4, duration: 0.5 } }}
                                                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                                            />
                                        )}
                                    </AnimatePresence>

                                    <motion.span
                                        className="relative z-10 flex items-center gap-2"
                                        animate={{ scale: hoveredIndex === index ? 1.05 : 1 }}
                                    >
                                        <item.icon
                                            size={18}
                                            strokeWidth={2.5}
                                            className={hoveredIndex === index ? "text-[#D4AF37]" : "text-[#0F392B]/40"}
                                        />
                                        {item.name}
                                    </motion.span>
                                </Link>
                            </Magnetic>
                        ))}
                    </div>

                    {/* CTA Button - Magnetic */}
                    <Magnetic>
                        <Link href="#steps">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative overflow-hidden bg-[#0F392B] text-white px-8 py-4 rounded-full text-base font-bold shadow-[0_8px_30px_rgb(15,57,43,0.3)] hover:shadow-[0_8px_40px_rgb(15,57,43,0.5)] transition-all flex items-center gap-2 group border border-white/10"
                            >
                                <span className="relative z-10">Get Started</span>
                                <motion.div
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                >
                                    <ArrowRight size={18} className="relative z-10 text-[#D4AF37]" />
                                </motion.div>

                                {/* Liquid Shine Effect */}
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                            </motion.button>
                        </Link>
                    </Magnetic>
                </div>
            </motion.div>
        </div>
    );
}
