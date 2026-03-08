import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, popIn } from '../../animations/motionVariants';
import { Laptop, Database, Zap, Globe, Cpu } from 'lucide-react';

const whatIDoData = [
    {
        title: "Custom Web Applications",
        description: "Built-to-order web applications tailored to specific business needs and workflows.",
        icon: Laptop
    },
    {
        title: "Business Management Systems",
        description: "Robust internal tools and platforms to manage operations, data, and users efficiently.",
        icon: Database
    },
    {
        title: "Automation Tools",
        description: "Scripts and systems that eliminate repetitive tasks and streamline business processes.",
        icon: Zap
    },
    {
        title: "Modern Business Websites",
        description: "High-performance, responsive websites that enhance professional online presence.",
        icon: Globe
    },
    {
        title: "API Development",
        description: "Secure, scalable backend services and integrations to power modern digital ecosystems.",
        icon: Cpu
    }
];

const WhatIDo: React.FC = () => {
    return (
        <section id="what-i-do" className="py-16 bg-[#181818] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="text-center mb-10">
                        <h2 className="text-2xl md:text-4xl font-black mb-3 tracking-tighter text-white uppercase italic">
                            What I Do
                        </h2>
                        <div className="w-12 h-1 bg-primary mx-auto rounded-full mb-4"></div>
                        <p className="text-[10px] md:text-xs text-gray-400 font-medium max-w-xl mx-auto uppercase tracking-widest px-4">
                            Helping businesses and organizations build smart digital solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {whatIDoData.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={index}
                                    variants={popIn}
                                    className="bg-[#1c1c1c] p-4 rounded-xl border border-white/5 hover:border-primary/30 transition-all duration-500 shadow-xl group flex flex-col items-center text-center"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                                        <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-[11px] font-bold text-white mb-2 group-hover:text-primary transition-colors tracking-tight uppercase">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400 text-[10px] font-medium leading-relaxed line-clamp-2">
                                        {item.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WhatIDo;
