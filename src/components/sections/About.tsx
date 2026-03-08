import React from 'react';
import { motion } from 'framer-motion';
import aboutData from '../../content/about.json';
import type { AboutContent } from '../../types/global.types';
import { fadeIn, fadeInUp, staggerContainer, popIn } from '../../animations/motionVariants';

const About: React.FC = () => {
    const content = aboutData as AboutContent;

    return (
        <section id="about" className="py-20 relative bg-[#181818]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div variants={fadeInUp} className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">About Me</h2>
                        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div variants={fadeIn} className="relative">
                            {/* Abstract container for photo */}
                            <div className="aspect-square max-w-md mx-auto relative group">
                                <div className="absolute inset-0 bg-linear-to-tr from-primary/30 to-purple-500/30 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                                <div className="absolute inset-0 bg-[#242424] rounded-xl border border-gray-800 p-4 flex flex-col justify-center shadow-xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500 z-10">
                                    <h3 className="text-lg font-bold text-white mb-2">Core Philosophy</h3>
                                    <ul className="space-y-4">
                                        {content.skillsHighlight.map((skill, index) => (
                                            <li key={index} className="flex items-center text-gray-300 text-xs">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="space-y-6 lg:pl-8">
                            <h3 className="text-xl md:text-2xl font-semibold text-primary">My Journey</h3>
                            <p className="text-base text-gray-400 leading-relaxed font-light">
                                {content.summary}
                            </p>

                            <motion.div
                                variants={popIn}
                                className="bg-[#242424] p-3 rounded-lg border border-gray-800 shadow-lg shadow-black/20"
                            >
                                <h4 className="text-base font-medium text-white mb-2 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                                    Career Objective
                                </h4>
                                <p className="text-sm text-gray-400 font-light leading-relaxed">
                                    {content.careerObjective}
                                </p>
                            </motion.div>

                            <div className="flex items-center gap-2 text-gray-500 text-sm font-medium mt-8">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                <span>{content.location}</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
