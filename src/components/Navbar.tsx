import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import brandData from '../content/brand.json';
import type { Brand } from '../types/global.types';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
    const brand = brandData as Brand;
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'Projects', href: '/projects' },
        { name: 'Certificates', href: '/certificates' },
        { name: 'Contact', href: '/contact' }
    ];

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    return (
        <nav className="fixed w-full z-100 bg-[#0a0a0a]/80 backdrop-blur-2xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 md:h-20">
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-linear-to-br from-primary to-purple-600 p-px transform group-hover:rotate-6 transition-transform duration-500">
                            <div className="w-full h-full rounded-[7px] md:rounded-[11px] bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
                                <img
                                    src={brand.logo}
                                    alt={brand.brandName}
                                    className="w-5 h-5 md:w-7 md:h-7 object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/1a1a1a/ffffff?text=' + brand.shortName;
                                    }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm md:text-base font-black tracking-tight text-white group-hover:text-primary transition-colors leading-none uppercase">
                                {brand.brandName}
                            </span>
                            <span className="text-[8px] md:text-[9px] font-bold text-gray-500 tracking-[0.3em] uppercase leading-none mt-1">
                                {brand.shortName}
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95 ${isActive
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="md:hidden bg-[#0a0a0a] border-b border-white/5 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-2">
                            {navLinks.map((link) => {
                                const isActive = location.pathname === link.href;
                                return (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className={`block px-4 py-4 rounded-xl text-xs font-black uppercase tracking-[0.2em] transition-all ${isActive
                                            ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(var(--primary-rgb),0.1)]'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
