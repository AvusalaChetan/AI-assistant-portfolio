export interface Education {
  degree: string;
  year?: string;
  score: string;
  institution: string;
  duration: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  status?: string;
}
export interface OpenSourceContribution {
  name: string;
  contribution: string;
  highlights: string[];
}

export interface Achievements {
  openSource: OpenSourceContribution[];
}

export interface Project {
  name: string;
  type?: string;
  description?: string;
  techStack: string[];
  highlights?: string[];
  github?: string;
  liveDemo?: string;
  npm?: string;
}

interface Skills {
  languages: string[];
  backend: string[];
  frontend: string[];
  tools: string[];
}

export interface About {
  name: string;
  role: string;
  contact: {
    email: string;
    phone: string;
    location: "Hyderabad, India";
  };
  links: {
    linkedin: "linkedin.com/in/avusalachetan",
    github: "github.com/AvusalaChetan",
    portfolio: "avusalachetan.netlify.app",
  },
  education: Education[];
  summary: string;
  skills: Skills;
  projects: Project[];
  certifications: Certification[];
  achivements: Achievements;
}
