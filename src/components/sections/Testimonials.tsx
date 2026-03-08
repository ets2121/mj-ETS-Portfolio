import React from 'react';
import { motion } from 'framer-motion';
import testimonialData from '../../content/testimonials.json';
import type { Testimonial } from '../../types/global.types';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
    const testimonials = testimonialData as Testimonial[];

    // Duplicate testimonials for seamless loop
    const doubledTestimonials = [...testimonials, ...testimonials];

    return (
        <section id="testimonials" className="py-24 bg-[#0a0a0a] overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                <div className="text-center">
                    <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">Kind Words</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-8"></div>
                    <p className="text-xs md:text-sm text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                        Feedback from clients and colleagues I've had the pleasure of working with.
                    </p>
                </div>
            </div>

            {/* Infinite Scroll Container */}
            <div className="relative flex overflow-x-hidden group/marquee py-6">
                <motion.div
                    className="flex gap-6 px-4"
                    animate={{
                        x: [0, "-50%"]
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 70, // Slightly slower for more premium feel
                            ease: "linear",
                        },
                    }}
                >
                    {doubledTestimonials.map((testimonial, index) => (
                        <div
                            key={`${testimonial.id}-${index}`}
                            className="w-[260px] md:w-[320px] shrink-0 bg-[#1c1c1c] p-6 rounded-2xl border border-white/5 shadow-xl relative flex flex-col group hover:border-primary/30 transition-all duration-700 hover:scale-[1.01]"
                        >
                            <div className="absolute top-5 right-6 opacity-5 group-hover:opacity-10 transition-all duration-700">
                                <Quote className="w-6 h-6 text-primary" />
                            </div>

                            <p className="text-gray-300 text-[12px] md:text-[13px] leading-relaxed italic font-medium mb-6 flex-1 relative z-10">
                                "{testimonial.text}"
                            </p>

                            <div className="flex items-center gap-3 relative z-10">
                                <div className="w-9 h-9 rounded-lg overflow-hidden ring-1 ring-white/5 group-hover:ring-primary/40 transition-all duration-700 shadow-xl">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${testimonial.name}&background=646cff&color=fff&size=256`;
                                        }}
                                    />
                                </div>
                                <div className="overflow-hidden">
                                    <h4 className="text-white font-black text-xs uppercase tracking-tight group-hover:text-primary transition-colors duration-500 truncate">{testimonial.name}</h4>
                                    <p className="text-primary/70 text-[8px] font-bold uppercase tracking-[0.2em] mt-1 truncate">{testimonial.role}</p>
                                </div>
                            </div>

                            {/* Center Focus Glow Effect */}
                            <div className="absolute inset-0 bg-primary/2 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700 pointer-events-none rounded-3xl"></div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Gradient Overlays for smooth edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
        </section>
    );
};

export default Testimonials;
