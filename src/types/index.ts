export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  features: string[];
  challenges?: string;
  outcomes?: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  image: string;
  certificate?: string;
  details: string[];
}

export interface Profile {
  name: string;
  roles: string[];
  bio: string;
  image: string;
  stats: {
    projects: string;
    experience: string;
  };
  skills: string[];
  contact: {
    email: string;
    linkedin: string;
    instagram: string;
    github: string;
  };
}