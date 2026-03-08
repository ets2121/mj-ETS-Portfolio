export interface AboutContent {
    summary: string;
    careerObjective: string;
    location: string;
    skillsHighlight: string[];
}

export interface TechItem {
    name: string;
    icon: string;
}

export interface TechStackContent {
    frontend: TechItem[];
    backend: TechItem[];
    database: TechItem[];
    tools: TechItem[];
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    achievements: string[];
    technologies: string[];
}

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    url: string;
    image: string;
    category: "Courses & Badges" | "Webinar Certificates" | "Other Certificates";
}


export interface Testimonial {
    id: string;
    name: string;
    role: string;
    image: string;
    text: string;
}

export interface SocialLink {
    platform: string;
    url: string;
    username: string;
}

export interface ContactContent {
    email: string;
    availability: {
        status: string;
        isAvailable: boolean;
    };
    socials: SocialLink[];
    location: string;
    phone?: string;
}


export interface Brand {
    brandName: string;
    shortName: string;
    logo: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
    features: string[];
}
