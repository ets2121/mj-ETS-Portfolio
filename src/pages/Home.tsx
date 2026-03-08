import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import TechStack from '../components/sections/TechStack';
import ExperienceSection from '../components/sections/Experience';
import WhatIDo from '../components/sections/WhatIDo';
import Projects from '../components/sections/Projects';
import CertificatesSection from '../components/sections/Certificates';
import Testimonials from '../components/sections/Testimonials';
import ServicesSection from '../components/sections/Services';
import ContactSection from '../components/sections/Contact';

const Home: React.FC = () => {
    return (
        <main className="bg-[#121212] selection:bg-primary/30">
            <Hero />
            <About />
            <WhatIDo />
            <ExperienceSection />
            <TechStack />
            <Projects isFullPage={false} />
            <CertificatesSection isFullPage={false} />
            <Testimonials />
            <ServicesSection isButtonOnly={true} />
            <ContactSection isFullPage={false} />
        </main>
    );
};

export default Home;
