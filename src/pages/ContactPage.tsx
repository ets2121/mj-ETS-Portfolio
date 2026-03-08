import React from 'react';
import ContactSection from '../components/sections/Contact';

const ContactPage: React.FC = () => {
    return (
        <div className="pt-20">
            <ContactSection isFullPage={true} />
        </div>
    );
};

export default ContactPage;
