import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import projectsData from '../../content/projects.json';
import type { Project } from '../../types/project.types';
import { fadeInUp, staggerContainer, popIn } from '../../animations/motionVariants';
import { Github, ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight, Layout, Cpu, CheckCircle2 } from 'lucide-react';

interface ProjectsProps {
    isFullPage?: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ isFullPage = false }) => {
    const allProjects = projectsData as Project[];
    const availableProjects = allProjects.filter(p => p.isAvailable);

    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const filteredProjects = isFullPage
        ? availableProjects
        : availableProjects.filter(p => p.selected);

    // Combine thumbnail and images for the gallery
    const galleryImages = selectedProject
        ? [selectedProject.thumbnail, ...selectedProject.images]
        : [];

    const openProject = (project: Project) => {
        setSelectedProject(project);
        setActiveImageIndex(0);
        document.body.style.overflow = 'hidden';
    };

    const closeProject = () => {
        setSelectedProject(null);
        document.body.style.overflow = 'auto';
    };

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedProject) {
            setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
        }
    };

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedProject) {
            setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
        }
    };

    // Keyboard navigation for the modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedProject) return;
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeProject();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject, galleryImages.length]);

    return (
        <section id="projects" className={`py-20 ${isFullPage ? 'bg-[#121212]' : 'bg-[#181818]'} relative`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <motion.div variants={fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className={!isFullPage ? "text-center md:text-left w-full" : ""}>
                            <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white">
                                {isFullPage ? "Project Catalog" : "Featured Work"}
                            </h2>
                            <div className={`w-16 h-1 bg-primary rounded-full mb-6 ${!isFullPage ? "mx-auto md:mx-0" : ""}`}></div>
                        </div>
                    </motion.div>

                    <motion.div layout className={`grid grid-cols-2 ${!isFullPage ? 'md:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'} gap-3`}>
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project) => (
                                <motion.div
                                    layout
                                    variants={popIn}
                                    initial="hidden"
                                    whileInView="visible"
                                    exit="exit"
                                    viewport={{ once: true }}
                                    key={project.id}
                                    onClick={() => openProject(project)}
                                    className="bg-[#1c1c1c] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 group transition-all cursor-pointer shadow-xl flex flex-col h-full"
                                >
                                    <div className="relative aspect-video bg-[#161616] overflow-hidden">
                                        <img
                                            src={project.thumbnail}
                                            alt={project.title}
                                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop';
                                            }}
                                        />

                                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>

                                        <div className="absolute bottom-2 left-2 flex items-center gap-1.5 transform translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                            <span className="flex items-center gap-1 text-[8px] font-black text-white px-2 py-0.5 bg-primary/40 backdrop-blur-md rounded-md border border-primary/30">
                                                <Layout className="w-2.5 h-2.5" />
                                                View
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-3 flex-1 flex flex-col">
                                        <h3 className="text-[13px] font-bold text-white mb-1 group-hover:text-primary transition-colors leading-tight tracking-tight line-clamp-1">{project.title}</h3>
                                        <p className="text-gray-400 text-[10px] mb-2 line-clamp-2 font-medium leading-[1.3] flex-1">{project.description}</p>

                                        <div className="flex flex-wrap gap-1 mt-auto pt-2 border-t border-white/5">
                                            {project.techStack.slice(0, 2).map((tech, idx) => (
                                                <span key={idx} className="px-1.5 py-0.5 text-[9px] font-bold bg-[#141414] border border-white/5 text-gray-500 rounded-sm uppercase tracking-tighter">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {!isFullPage && availableProjects.length > 4 && (
                        <div className="mt-16 text-center">
                            <Link
                                to="/projects"
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-full text-xs font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-xl shadow-primary/20 group"
                            >
                                Explore Full Catalog
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Enhanced Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-100 flex items-center justify-center bg-black/98 backdrop-blur-xl transition-all p-4"
                        onClick={closeProject}
                    >
                        <motion.button
                            className="fixed top-6 right-6 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all border border-white/10 z-120 hover:scale-110 active:scale-95"
                            onClick={closeProject}
                        >
                            <X className="w-6 h-6" />
                        </motion.button>

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 30 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative bg-[#141414] w-full max-w-7xl h-full lg:h-[90vh] rounded-3xl md:rounded-4xl overflow-hidden shadow-2xl border border-white/5 flex flex-col lg:flex-row"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Gallery Section */}
                            <div className="lg:w-3/5 h-[40vh] lg:h-auto bg-[#0a0a0a] relative group/gallery overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeImageIndex}
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                                        className="w-full h-full flex items-center justify-center p-4 md:p-8"
                                    >
                                        <img
                                            src={galleryImages[activeImageIndex]}
                                            alt={`${selectedProject.title} screenshot ${activeImageIndex}`}
                                            className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Gallery Navigation */}
                                {galleryImages.length > 1 && (
                                    <>
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-primary backdrop-blur-xl text-white rounded-2xl border border-white/10 opacity-0 group-hover/gallery:opacity-100 transition-all hover:scale-110 active:scale-90"
                                        >
                                            <ChevronLeft className="w-6 h-6" />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-primary backdrop-blur-xl text-white rounded-2xl border border-white/10 opacity-0 group-hover/gallery:opacity-100 transition-all hover:scale-110 active:scale-90"
                                        >
                                            <ChevronRight className="w-6 h-6" />
                                        </button>

                                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                                            {galleryImages.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setActiveImageIndex(idx)}
                                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeImageIndex ? 'bg-primary w-8' : 'bg-white/20 w-1.5 hover:bg-white/40'}`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}

                                <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-lg border border-white/10">
                                    <span className="text-[10px] font-black text-white uppercase tracking-widest">
                                        {activeImageIndex === 0 ? 'Main Preview' : `Shot ${activeImageIndex}`}
                                    </span>
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="lg:w-2/5 flex flex-col flex-1 min-h-0 overflow-hidden">
                                <div
                                    className="p-6 md:p-10 overflow-y-auto custom-scrollbar flex-1 space-y-8 bg-[#141414]"
                                    data-lenis-prevent
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest rounded-full border border-primary/20">
                                                Technical Project
                                            </span>
                                            <span className="px-3 py-1 bg-white/5 text-gray-400 text-[9px] font-bold rounded-full border border-white/10 uppercase">
                                                {selectedProject.status}
                                            </span>
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight tracking-tight">
                                            {selectedProject.title}
                                        </h2>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <h4 className="flex items-center gap-3 text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                                <div className="w-8 h-px bg-white/10"></div>
                                                Overview
                                            </h4>
                                            <p className="text-gray-400 text-[13px] leading-relaxed font-medium">
                                                {selectedProject.description}
                                            </p>
                                        </div>

                                        <div className="space-y-6">
                                            <h4 className="flex items-center gap-3 text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                                <div className="w-8 h-px bg-white/10"></div>
                                                Tech Stack
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedProject.techStack.map((tech, idx) => (
                                                    <span key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1a1a] text-white text-[10px] font-bold rounded-xl border border-white/10 hover:border-primary/50 transition-colors">
                                                        <Cpu className="w-3 h-3 text-primary" />
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <h4 className="flex items-center gap-3 text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                                <div className="w-8 h-px bg-white/10"></div>
                                                Key Features
                                            </h4>
                                            <ul className="grid grid-cols-1 gap-3">
                                                {selectedProject.features.map((feature, idx) => (
                                                    <li key={idx} className="flex items-start gap-3 p-3 bg-[#181818] rounded-xl border border-white/5 hover:bg-[#1a1a1a] transition-colors group/feat">
                                                        <div className="w-5 h-5 flex items-center justify-center bg-primary/10 rounded-md shrink-0 mt-0.5 group-hover/feat:bg-primary transition-colors">
                                                            <CheckCircle2 className="w-3 h-3 text-primary group-hover/feat:text-white" />
                                                        </div>
                                                        <span className="text-gray-300 text-[11px] font-medium leading-relaxed">{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* External Links - Sticky at bottom of info section */}
                                <div className="p-6 md:p-8 bg-[#121212] border-t border-white/5 flex gap-3 shrink-0">
                                    {selectedProject.live && selectedProject.live !== "" && (
                                        <a
                                            href={selectedProject.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-[12px] font-black transition-all shadow-xl shadow-primary/20 hover:scale-[1.02]"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                            Live Demo
                                        </a>
                                    )}
                                    {selectedProject.github && selectedProject.github !== "" && (
                                        <a
                                            href={selectedProject.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[12px] font-black border border-white/5 transition-all hover:scale-[1.02]"
                                        >
                                            <Github className="w-3.5 h-3.5" />
                                            Source
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
