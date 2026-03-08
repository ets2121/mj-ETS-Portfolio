export interface HeroContent {
    name: string;
    title: string[];
    tagline: string;
    description: string;
    profileImage: string;
    backgroundImage: string;
    experienceBadge: string;
    cta: {
        primary: {
            label: string;
            link: string;
        };
        secondary: {
            label: string;
            link: string;
        };
    };
}
