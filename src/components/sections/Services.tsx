import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import servicesData from '../../content/services.json';
import type { Service } from '../../types/global.types';
import { staggerContainer, popIn } from '../../animations/motionVariants';
import { Code, Layers, Layout, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, any> = {
    Code,
    Layers,
    Layout,
    Zap
};

interface ServicesSectionProps {
    isFullPage?: boolean;
    isButtonOnly?: boolean;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ isFullPage = false, isButtonOnly = false }) => {
    const allServices = servicesData as Service[];
    const displayServices = isFullPage ? allServices : allServices.slice(0, 4);

    if (isButtonOnly) {
        return (
            <section id="services" className="py-24 bg-[#181818] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="flex flex-col md:flex-row items-center justify-between gap-12 bg-[#242424] p-10 md:p-16 rounded-[3rem] border border-gray-800 shadow-2xl relative group overflow-hidden"
                    >
                        {/* Decorative Background Element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors duration-700"></div>

                        <div className="relative z-10 text-center md:text-left">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Our Services</h2>
                            <p className="text-gray-400 font-light max-w-xl text-lg leading-relaxed">
                                Explore our comprehensive range of professional digital solutions tailored to elevate your business.
                            </p>
                        </div>

                        <div className="relative z-10 shrink-0">
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-3 px-10 py-5 bg-primary hover:bg-primary-hover text-white rounded-2xl text-base font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-2xl shadow-primary/30 active:scale-95"
                            >
                                View All Services
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section id="services" className={`py-24 ${isFullPage ? 'bg-[#121212]' : 'bg-[#181818]'} relative overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">Our Services</h2>
                        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-8"></div>
                        <p className="text-xs md:text-sm text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                            Solutions designed to empower your digital presence and drive innovation.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {displayServices.map((service) => {
                            const IconComponent = iconMap[service.icon] || Code;
                            return (
                                <motion.div
                                    key={service.id}
                                    variants={popIn}
                                    className="group bg-[#1c1c1c] p-4 rounded-xl border border-white/5 hover:border-primary/30 transition-all duration-500 shadow-xl flex flex-col h-full"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-4 border border-primary/10 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                                        <IconComponent className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-[14px] font-bold text-white mb-2 group-hover:text-primary transition-colors tracking-tight">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 text-[11px] font-medium leading-relaxed mb-4 flex-1 line-clamp-3">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-1.5 mb-6">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-[10px] text-gray-300 font-medium">
                                                <CheckCircle2 className="w-2.5 h-2.5 text-primary/60 mr-1.5 shrink-0" />
                                                <span className="truncate">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    {isFullPage && (
                                        <button className="w-full py-2.5 bg-[#141414] hover:bg-primary text-white rounded-lg text-xs font-black uppercase tracking-widest transition-all border border-white/5 hover:border-primary flex items-center justify-center gap-2 group/btn">
                                            Learn More
                                            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>

                    {!isFullPage && allServices.length > 4 && (
                        <div className="mt-16 text-center">
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary/20"
                            >
                                View All Services
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;
