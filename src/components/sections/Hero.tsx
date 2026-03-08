import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { HeroContent } from '../../types/hero.types';
import heroData from '../../content/hero.json';
import brandData from '../../content/brand.json';
import { fadeInUp, staggerContainer, popIn } from '../../animations/motionVariants';
import { ArrowRight, Download } from 'lucide-react';

const Hero: React.FC = () => {
    const content = heroData as HeroContent;
    const [titleIndex, setTitleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prevIndex) => (prevIndex + 1) % content.title.length);
        }, 3000); // Change title every 3 seconds

        return () => clearInterval(interval);
    }, [content.title.length]);

    // Construct background style using the image path from JSON
    const heroBgStyle = {
        backgroundImage: `url(${content.backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Simple Parallax
    };

    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16" style={heroBgStyle}>
            {/* Dark Overlay for Readability */}
            <div className="absolute inset-0 bg-linear-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#121212] z-0"></div>

            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">

                    <motion.div
                        className="flex-1 text-center lg:text-left pt-10 lg:pt-0 z-10"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h2 variants={fadeInUp} className="text-xs md:text-sm text-gray-400 font-light tracking-[0.3em] mb-4 uppercase">
                            <span className="text-primary mr-2">/&gt;</span> Hello, I'm {content.name}
                        </motion.h2>

                        {/* Rotating Animation for Title - Dynamic Height for Wrapping */}
                        <div className="min-h-16 sm:min-h-20 md:min-h-24 relative mb-6 w-full flex items-center justify-center lg:justify-start">
                            <AnimatePresence mode="wait">
                                <motion.h1
                                    key={titleIndex}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -15 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                    className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight w-full text-center lg:text-left overflow-wrap-anywhere"
                                >
                                    <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-purple-400">
                                        {content.title[titleIndex]}
                                    </span>
                                </motion.h1>
                            </AnimatePresence>
                        </div>

                        <motion.h3 variants={fadeInUp} className="text-lg md:text-xl text-gray-300 font-medium mb-6 max-w-2xl mx-auto lg:mx-0">
                            {content.tagline}
                        </motion.h3>

                        <motion.p variants={fadeInUp} className="text-sm md:text-base text-gray-500 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light">
                            {content.description}
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a
                                href={content.cta.primary.link}
                                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/20"
                            >
                                {content.cta.primary.label}
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>

                            <a
                                href={content.cta.secondary.link}
                                className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                            >
                                <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                                {content.cta.secondary.label}
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="flex-1 flex justify-center relative order-first lg:order-last mb-8 lg:mb-0"
                        variants={popIn}
                        initial="hidden"
                        animate="visible"
                    >
                        <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full p-1 bg-linear-to-tr from-primary/50 to-purple-500/50 shadow-2xl shadow-primary/10">
                            <motion.div
                                className="w-full h-full rounded-full bg-[#1a1a1a] flex items-center justify-center overflow-hidden border-4 sm:border-8 border-[#121212] relative"
                                animate={{ y: [0, -8, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            >
                                <img
                                    src={content.profileImage}
                                    alt={content.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/1a1a1a/ffffff?text=Profile';
                                    }}
                                />
                            </motion.div>

                            {/* Brand Logo Badge - Repositioned & Enlarged */}
                            <motion.div
                                className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-8 w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center z-20 overflow-hidden group border-2 border-primary/40 rounded-full shadow-[0_0_30px_rgba(var(--color-primary),0.2)]"
                                initial={{ scale: 0, opacity: 0, x: 30 }}
                                animate={{ scale: 1, opacity: 1, x: 0 }}
                                transition={{ delay: 0.8, type: "spring", stiffness: 150 }}
                            >
                                <img
                                    src={brandData.logo}
                                    alt={brandData.brandName}
                                    className="w-4/5 h-4/5 object-contain group-hover:scale-115 transition-transform duration-500"
                                />
                            </motion.div>

                            {/* Experience Badge */}
                            <motion.div
                                className="absolute bottom-2 -right-2 sm:bottom-4 sm:-right-4 bg-[#202020] px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md"
                                animate={{ y: [0, 8, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            >
                                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest bg-clip-text text-transparent bg-linear-to-r from-primary to-purple-400">
                                    {content.experienceBadge}
                                </span>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
