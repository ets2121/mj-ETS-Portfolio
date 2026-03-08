import React from 'react';
import { Link } from 'react-router-dom';
import brandData from '../../content/brand.json';
import contactData from '../../content/contact.json';
import type { Brand, ContactContent } from '../../types/global.types';
import { Github, Linkedin, Facebook, Twitter, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
    const brand = brandData as Brand;
    const contact = contactData as ContactContent;
    const year = new Date().getFullYear();

    // Map platform names to Lucide icons
    const getIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'github': return <Github className="w-5 h-5" />;
            case 'linkedin': return <Linkedin className="w-5 h-5" />;
            case 'facebook': return <Facebook className="w-5 h-5" />;
            case 'twitter': return <Twitter className="w-5 h-5" />;
            default: return null;
        }
    };

    return (
        <footer className="py-12 bg-[#0a0a0a] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <Link to="/" className="text-2xl font-black tracking-tighter text-white mb-2 uppercase hover:text-primary transition-colors">
                            {brand.brandName}
                        </Link>
                        <p className="text-gray-500 text-sm font-light max-w-xs">
                            Designing and engineering digital experiences with precision and passion.
                        </p>
                        {contact.phone && (
                            <a href={`tel:${contact.phone}`} className="mt-4 flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm font-bold">
                                <Phone className="w-4 h-4" />
                                {contact.phone}
                            </a>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {contact.socials.map((social, index) => {
                            const icon = getIcon(social.platform);
                            if (!icon) return null;
                            return (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 bg-white/5 rounded-2xl text-gray-400 hover:text-primary hover:bg-white/10 transition-all active:scale-95"
                                    title={social.platform}
                                >
                                    {icon}
                                </a>
                            );
                        })}
                        <a href={`mailto:${contact.email}`} className="p-3 bg-white/5 rounded-2xl text-gray-400 hover:text-primary hover:bg-white/10 transition-all active:scale-95" title="Email">
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">
                            © {year} {brand.brandName}
                        </p>
                        <p className="text-gray-600 text-[10px] font-medium">
                            Premium Portfolio Experience
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
