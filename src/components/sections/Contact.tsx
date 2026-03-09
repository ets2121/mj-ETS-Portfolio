import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import contactData from '../../content/contact.json';
import type { ContactContent } from '../../types/global.types';
import { staggerContainer, slideInLeft, slideInRight, fadeInUp } from '../../animations/motionVariants';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, ArrowRight, UserCheck, MessageSquare, Globe, Facebook, Instagram, MessageCircle, Phone, MessageSquare as WhatsAppIcon } from 'lucide-react';

interface ContactSectionProps {
    isFullPage?: boolean;
}

const ContactSection: React.FC<ContactSectionProps> = ({ isFullPage = false }) => {
    const contact = contactData as ContactContent;

    const getIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'github': return <Github className="w-5 h-5" />;
            case 'linkedin': return <Linkedin className="w-5 h-5" />;
            case 'twitter': return <Twitter className="w-5 h-5" />;
            case 'facebook': return <Facebook className="w-5 h-5" />;
            case 'instagram': return <Instagram className="w-5 h-5" />;
            case 'messenger': return <MessageCircle className="w-5 h-5" />;
            case 'whatsapp': return <MessageSquare className="w-5 h-5" />;
            case 'telegram': return <Send className="w-5 h-5" />;
            default: return <Globe className="w-5 h-5" />;
        }
    };

    return (
        <section id="contact" className={`py-24 ${isFullPage ? 'bg-[#121212]' : 'bg-[#181818]'} relative overflow-hidden`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Get In Touch</h2>
                        <div className="w-16 h-1.5 bg-primary mx-auto rounded-full mb-8"></div>
                        <p className="text-gray-400 font-light max-w-2xl mx-auto text-lg leading-relaxed">
                            {isFullPage
                                ? "I'm currently available for freelance work or full-time roles. Let's discuss how we can work together to build something amazing."
                                : "Have a question or want to work together? My inbox is always open."
                            }
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Contact Info Card */}
                        <motion.div variants={slideInLeft} className="flex-1 lg:max-w-md">
                            <div className="bg-[#242424] rounded-3xl p-8 border border-gray-800 shadow-2xl relative overflow-hidden h-full">
                                {contact.availability.isAvailable && (
                                    <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold mb-10 shadow-lg shadow-green-500/5">
                                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                                        {contact.availability.status}
                                    </div>
                                )}

                                <div className="space-y-10">
                                    <div className="flex items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div className="ml-5">
                                            <h4 className="text-xs text-gray-500 uppercase tracking-widest font-black mb-1">Email Me</h4>
                                            <a href={`mailto:${contact.email}`} className="text-lg text-white hover:text-primary transition-colors font-bold block mb-1">
                                                {contact.email}
                                            </a>
                                            <span className="text-[10px] text-gray-600 font-medium">Response time: &lt; 24 hours</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start group">
                                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:-rotate-6">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div className="ml-5">
                                            <h4 className="text-xs text-gray-500 uppercase tracking-widest font-black mb-1">Location</h4>
                                            <p className="text-lg text-white font-bold">
                                                {contact.location}
                                            </p>
                                            <span className="text-[10px] text-gray-600 font-medium">Open to remote & relocation</span>
                                        </div>
                                    </div>

                                    {contact.phone && (
                                        <div className="flex items-start group">
                                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 transition-all duration-500 group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                                                <Phone className="w-6 h-6" />
                                            </div>
                                            <div className="ml-5">
                                                <h4 className="text-xs text-gray-500 uppercase tracking-widest font-black mb-1">Phone</h4>
                                                <a href={`tel:${contact.phone}`} className="text-lg text-white hover:text-primary transition-colors font-bold block">
                                                    {contact.phone}
                                                </a>
                                                <span className="text-[10px] text-gray-600 font-medium">Monday — Friday</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-16 pt-10 border-t border-gray-800/50">
                                    <h4 className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-6">Digital Presence</h4>
                                    <div className="grid grid-cols-3 gap-3">
                                        {contact.socials.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-[#1a1a1a] hover:bg-primary hover:text-white transition-all duration-500 text-gray-500 group border border-gray-800 hover:border-primary shadow-lg"
                                            >
                                                {getIcon(social.platform)}
                                                <span className="mt-2 text-[9px] font-bold uppercase tracking-tighter group-hover:text-white transition-colors">{social.platform}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form & Extra Info */}
                        <motion.div variants={slideInRight} className="flex-1 space-y-8">
                            <form className="bg-[#242424] rounded-3xl p-8 border border-gray-800 shadow-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="John Doe"
                                            className="w-full bg-[#1a1a1a] border border-gray-800 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-[#1a1a1a] border border-gray-800 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-inner"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        placeholder="Project Collaboration"
                                        className="w-full bg-[#1a1a1a] border border-gray-800 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-inner"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-2">Message Body</label>
                                    <textarea
                                        id="message"
                                        rows={6}
                                        placeholder="I'd love to chat about a potential project..."
                                        className="w-full bg-[#1a1a1a] border border-gray-800 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none shadow-inner"
                                    ></textarea>
                                </div>

                                <button
                                    type="button"
                                    className="w-full flex justify-center items-center gap-3 bg-primary hover:bg-primary-hover text-white font-black uppercase tracking-widest py-5 rounded-2xl transition-all hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-1 active:scale-[0.98]"
                                >
                                    <Send className="w-5 h-5 translate-x-1 -translate-y-1" />
                                    Launch Inquiry
                                </button>
                            </form>

                            {isFullPage && (
                                <motion.div
                                    variants={fadeInUp}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                    <div className="p-6 bg-[#242424] rounded-3xl border border-gray-800 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                                            <UserCheck className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h5 className="text-sm font-bold text-white">Hire for Full-time</h5>
                                            <p className="text-[10px] text-gray-500 leading-tight">Searching for a senior engineering lead? Let's talk scale.</p>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-[#242424] rounded-3xl border border-gray-800 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                                            <MessageSquare className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <h5 className="text-sm font-bold text-white">Quick Chat</h5>
                                            <p className="text-[10px] text-gray-500 leading-tight">Need a quick consultation? Book a 15min discovery call.</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {!isFullPage && (
                                <div className="text-center">
                                    <Link to="/contact" className="text-primary text-sm font-black uppercase tracking-widest hover:underline inline-flex items-center gap-2">
                                        Detailed Contact Information <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
