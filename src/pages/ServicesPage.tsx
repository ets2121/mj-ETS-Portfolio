import React from 'react';
import ServicesSection from '../components/sections/Services';
import ProcessFlow from '../components/sections/ProcessFlow';

const ServicesPage: React.FC = () => {
    return (
        <div className="pt-20 bg-[#121212]">
            <ServicesSection isFullPage={true} />
            <div className="border-t border-white/5 mx-auto max-w-7xl"></div>
            <ProcessFlow />
        </div>
    );
};

export default ServicesPage;
