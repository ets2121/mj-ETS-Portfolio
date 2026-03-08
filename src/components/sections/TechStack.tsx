import React from 'react';
import { motion } from 'framer-motion';
import techData from '../../content/techstack.json';
import type { TechStackContent, TechItem } from '../../types/global.types';
import { fadeInUp, staggerContainer, popIn } from '../../animations/motionVariants';

const TechStack: React.FC = () => {
    const content = techData as TechStackContent;

    const renderCategory = (title: string, items: TechItem[]) => (
        <motion.div variants={popIn} className="bg-[#1c1c1c] p-2.5 rounded-lg border border-white/5 hover:border-primary/30 transition-all shadow-xl">
            <h3 className="text-[10px] font-black mb-2.5 text-white uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1 h-2 bg-primary rounded-full"></span>
                {title}
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
                {items.map((item, index) => (
                    <div key={index} className="flex items-center gap-1.5 px-1.5 py-1 rounded-md group hover:bg-white/5 transition-all cursor-pointer border border-transparent">
                        <div className="w-4 h-4 rounded flex items-center justify-center bg-[#141414] border border-white/5 transition-all overflow-hidden shrink-0">
                            {item.icon ? (
                                <img
                                    src={item.icon}
                                    alt={item.name}
                                    className="w-2.5 h-2.5 object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                        (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="text-[8px] font-black text-gray-500 group-hover:text-primary">${item.name.charAt(0)}</div>`;
                                    }}
                                />
                            ) : (
                                <div className="text-[8px] font-black text-gray-500 group-hover:text-primary">{item.name.charAt(0)}</div>
                            )}
                        </div>
                        <span className="text-[9px] text-gray-500 font-bold group-hover:text-primary transition-colors truncate uppercase tracking-tighter">{item.name}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <section id="techstack" className="py-20 bg-[#121212] relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.div variants={fadeInUp} className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">Technical Arsenal</h2>
                        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6"></div>
                        <p className="text-xs md:text-sm text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
                            Technologies and tools I use to build scalable, high-performance applications.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {renderCategory("Frontend", content.frontend)}
                        {renderCategory("Backend", content.backend)}
                        {renderCategory("Database", content.database)}
                        {renderCategory("Tools & DevOps", content.tools)}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TechStack;
