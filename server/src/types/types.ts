import {education} from "../data/education.data";
import {openSource} from "../data/osc";
import {projects} from "../data/projects";
import {skills} from "../data/skills";

export type Message = {
  role: "user" | "assistant";
  content: string;
};

interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export interface About {
  name: string;
  handle: string;
  availability: string;
  role: string;
  location: string;
  email: string[];
  phone: string;
  github: string;
  linkedin: string;
  education: typeof education;
  summary: string;
  skills: typeof skills;
  projects?: typeof projects;
  openSource?: typeof openSource;
  certifications: Certification[];
}
