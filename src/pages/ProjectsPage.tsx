import React from 'react';
import Projects from '../components/sections/Projects';

const ProjectsPage: React.FC = () => {
    return (
        <div className="pt-20">
            <Projects isFullPage={true} />
        </div>
    );
};

export default ProjectsPage;
