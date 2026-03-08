import React from 'react';
import { motion } from 'framer-motion';
import processData from '../../content/process.json';
import { fadeInUp, staggerContainer } from '../../animations/motionVariants';
import { Search, Map, PenTool, Code2, ShieldCheck, Rocket } from 'lucide-react';

const icons = {
    Search,
    Map,
    PenTool,
    Code2,
    ShieldCheck,
    Rocket
};

const ProcessFlow: React.FC = () => {
    return (
        <section className="py-24 bg-[#121212] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="text-center mb-16"
                >
                    <motion.span variants={fadeInUp} className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
                        Our Workflow
                    </motion.span>
                    <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter">
                        The Process Behind <br /> <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-400">Excellence</span>
                    </motion.h2>
                    <motion.div variants={fadeInUp} className="w-16 h-1 bg-primary mx-auto rounded-full"></motion.div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {/* Connection Lines (Desktop) */}
                    <div className="hidden lg:block absolute top-[45%] left-0 w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent z-0"></div>

                    {processData.map((item, index) => {
                        const IconComponent = icons[item.icon as keyof typeof icons] || Code2;

                        return (
                            <motion.div
                                key={item.step}
                                variants={fadeInUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative z-10"
                            >
                                <div className="bg-[#1c1c1c] p-4 rounded-xl border border-white/5 hover:border-primary/20 transition-all duration-500 h-full flex flex-col items-center text-center hover:shadow-[0_15px_40px_rgba(0,0,0,0.3)]">
                                    <div className="w-10 h-10 bg-linear-to-br from-[#242424] to-[#1c1c1c] rounded-lg flex items-center justify-center mb-3 border border-white/5 group-hover:border-primary/40 group-hover:bg-primary transition-all duration-500 group-hover:rotate-3 group-hover:scale-110">
                                        <IconComponent className="w-4 h-4 text-primary group-hover:text-white transition-colors duration-500" />
                                    </div>

                                    <span className="text-primary/20 text-xl font-black mb-1 group-hover:text-primary/40 transition-colors duration-500">
                                        {item.step}
                                    </span>

                                    <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-primary transition-colors duration-500 tracking-tight">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-400 text-[10px] leading-relaxed font-medium px-1">
                                        {item.description}
                                    </p>

                                    {/* Number Badge */}
                                    <div className="absolute top-4 right-4 w-8 h-8 bg-[#242424] rounded-lg flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition-all duration-500">
                                        <span className="text-white text-[10px] font-black">
                                            {item.step}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProcessFlow;
