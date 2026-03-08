import React from 'react';
import { motion } from 'framer-motion';
import experienceData from '../../content/experience.json';
import type { Experience } from '../../types/global.types';
import { staggerContainer, slideInRight } from '../../animations/motionVariants';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection: React.FC = () => {
    const experiences = experienceData as Experience[];

    return (
        <section id="experience" className="py-20 bg-[#121212] relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">Experience</h2>
                        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-8"></div>
                        <p className="text-gray-400 font-medium text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                            My professional journey in building scalable products and leading technical teams.
                        </p>
                    </div>

                    <div className="relative border-l border-gray-800 ml-3 md:ml-6 space-y-12 pb-8">
                        {experiences.map((exp) => (
                            <motion.div
                                key={exp.id}
                                variants={slideInRight}
                                className="relative pl-8 md:pl-12"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute -left-1.5 md:-left-[7px] top-1.5 w-3 h-3 md:w-4 md:h-4 rounded-full bg-primary ring-4 ring-[#121212] shadow-[0_0_15px_rgba(var(--color-primary),0.5)]"></div>

                                <div className="bg-[#1a1a1a] rounded-lg p-4 md:p-5 border border-gray-800/50 hover:border-primary/30 transition-colors shadow-xl relative group">
                                    <div className="absolute inset-0 bg-linear-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none"></div>

                                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-2 gap-1 md:gap-0">
                                        <div>
                                            <h3 className="text-base md:text-lg font-bold text-white mb-0">{exp.role}</h3>
                                            <div className="flex items-center text-primary font-medium text-[10px] md:text-xs">
                                                <Briefcase className="w-3 h-3 mr-1" />
                                                {exp.company}
                                            </div>
                                        </div>

                                        <div className="flex flex-col md:items-end text-xs md:text-sm text-gray-500 font-light space-y-1">
                                            <div className="flex items-center">
                                                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                                {exp.startDate} — {exp.endDate}
                                            </div>
                                            <div className="flex items-center">
                                                <MapPin className="w-3.5 h-3.5 mr-1.5" />
                                                {exp.location}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 font-light text-[12px] md:text-[13px] mb-3 leading-snug">
                                        {exp.description}
                                    </p>

                                    <div className="mb-3 space-y-1">
                                        {exp.achievements.map((achievement, i) => (
                                            <div key={i} className="flex items-start">
                                                <span className="text-primary mr-2 mt-0.5 text-[7px]">♦</span>
                                                <span className="text-gray-300 text-[11px] font-light leading-tight">{achievement}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-1 pt-3 border-t border-gray-800/50">
                                        {exp.technologies.map((tech, i) => (
                                            <span key={i} className="px-2 py-0.5 bg-[#242424] text-gray-500 text-[9px] rounded-sm border border-gray-800">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ExperienceSection;
