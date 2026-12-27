import {About} from "../types/types";
import {projects} from "./projects";
import {skills} from "./skills";
import {contact} from "./contact";
import {openSource} from "./osc";
import {education} from "./education.data.js";

export const aboutMe: About = {
  name: "Avusala Chetan",
  handle: "@a.chetan",
  role: "Final-year ECE / Full-Stack Developer",
  availability: "Open to internships",
  location: "Hyderabad, India",

  summary:
    "Building full-stack web apps and open-source developer tools with React, Node.js, Express, TypeScript, MongoDB and Socket.IO. Focused on building full-stack apps, creating developer tools, and ECE & embedded systems.",

  skills,
  projects,
  education,
  openSource,
  ...contact,

  certifications: [
    {
      name: "Full Stack Development (MERN)",
      issuer: "Sheryians Coding School (in progress)",
      date: "2026",
    },
    {
      name: "React (Basic)",
      issuer: "HackerRank",
      date: "May 2025",
    },
  ],
};
