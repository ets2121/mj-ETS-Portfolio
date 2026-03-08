import React from 'react';
import CertificatesSection from '../components/sections/Certificates';

const CertificatesPage: React.FC = () => {
    return (
        <div className="pt-20">
            <CertificatesSection isFullPage={true} />
        </div>
    );
};

export default CertificatesPage;
