export interface Project {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    thumbnail: string;
    images: string[];
    github?: string;
    live?: string;
    features: string[];
    status: "Completed" | "In Development" | "Maintained" | "Archived";
    category: "Client" | "Personal";
    selected: boolean;
    isAvailable: boolean;
}
