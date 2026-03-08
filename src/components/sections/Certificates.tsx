import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import certData from '../../content/certificates.json';
import type { Certificate } from '../../types/global.types';
import { staggerContainer, popIn } from '../../animations/motionVariants';
import { Award, ArrowRight, Eye, X } from 'lucide-react';

interface CertificatesSectionProps {
    isFullPage?: boolean;
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ isFullPage = false }) => {
    const allCerts = certData as Certificate[];
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const categories = ['All', 'Courses & Badges', 'Webinar Certificates', 'Other Certificates'];

    const filteredCerts = activeCategory === 'All'
        ? allCerts
        : allCerts.filter(cert => cert.category === activeCategory);

    const displayCerts = isFullPage ? filteredCerts : allCerts.slice(0, 4);

    return (
        <section id="certificates" className={`py-20 ${isFullPage ? 'bg-[#121212]' : 'bg-[#181818]'} relative`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className={!isFullPage ? "text-center md:text-left w-full" : ""}>
                            <h2 className="text-2xl md:text-4xl font-black mb-4 tracking-tight text-white focus:outline-none">Certifications</h2>
                            <div className={`w-16 h-1 bg-primary rounded-full mb-6 ${!isFullPage ? "mx-auto md:mx-0" : ""}`}></div>
                        </div>

                        {isFullPage && (
                            <div className="flex flex-wrap items-center justify-center gap-2 p-1 bg-[#202020] rounded-xl border border-white/5">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={`grid grid-cols-2 ${!isFullPage ? 'md:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-3 lg:grid-cols-5'} gap-3`}>
                        <AnimatePresence mode="popLayout" initial={false}>
                            {displayCerts.map((cert) => (
                                <motion.div
                                    key={cert.id}
                                    layout
                                    variants={popIn}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    className="group bg-[#1c1c1c] p-2 rounded-lg border border-white/5 hover:border-primary/30 transition-all duration-300 flex flex-col h-full hover:shadow-xl"
                                >
                                    <div
                                        className="relative aspect-video rounded-md overflow-hidden mb-2 cursor-pointer group/img"
                                        onClick={() => setSelectedImage(cert.image)}
                                    >
                                        <img
                                            src={cert.image}
                                            alt={cert.title}
                                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop';
                                            }}
                                        />

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[1px]">
                                            <div className="bg-black/40 p-2.5 rounded-full transform translate-y-2 group-hover/img:translate-y-0 transition-transform duration-500">
                                                <Eye className="w-4 h-4 text-white" />
                                            </div>
                                        </div>

                                        <div className="absolute top-1.5 left-1.5 px-1 py-1 bg-black/40 backdrop-blur-md rounded-md">
                                            <Award className="w-2.5 h-2.5 text-primary" />
                                        </div>
                                    </div>

                                    <div className="flex flex-col flex-1 px-0.5">
                                        <div className="flex justify-between items-start mb-0.5">
                                            <h3 className="text-[11px] font-bold text-white group-hover:text-primary transition-colors leading-tight line-clamp-1 tracking-tighter">
                                                {cert.title}
                                            </h3>
                                        </div>
                                        <div className="flex items-center text-[9px] text-gray-500 font-medium mb-2">
                                            <span className="truncate">{cert.issuer}</span>
                                            <span className="mx-1">•</span>
                                            <span className="shrink-0">{cert.date}</span>
                                        </div>
                                        <div className="mt-auto">
                                            <span className="inline-block px-2 py-0.5 bg-[#141414] text-primary text-[9px] font-black uppercase tracking-wider rounded-md border border-primary/10">
                                                {cert.category}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {!isFullPage && allCerts.length > 4 && (
                        <div className="mt-12 text-center">
                            <Link
                                to="/certificates"
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-full text-xs font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-xl shadow-primary/20"
                            >
                                View All Certifications
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Full Image Preview Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-sm cursor-pointer"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.button
                            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-10"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X className="w-6 h-6" />
                        </motion.button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-5xl w-full h-full flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage}
                                alt="Certificate Preview"
                                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-white/10"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default CertificatesSection;
