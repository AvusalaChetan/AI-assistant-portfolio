import {About} from "../types/types";

export const aboutMe: About = {
  name: "Avusala Chetan",
  role: "MERN Stack Developer",
  contact: {
    email: "avusalachetan@gmail.com",
    phone: "+91 6303689310",
    location: "Hyderabad, India",
  },
  links: {
    linkedin: "linkedin.com/in/avusalachetan",
    github: "github.com/AvusalaChetan",
    portfolio: "avusalachetan.netlify.app",
  },
  summary:
    "Final-year ECE student and MERN developer (React, TypeScript, Node.js, Express.js, MongoDB). Published express-jetstart, an npm CLI with 1,300+ downloads, and merged a PR into the mx-icons open-source library. Seeking a MERN/Full Stack Developer internship.",

  skills: {
    languages: ["JavaScript", "TypeScript"],
    backend: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
    frontend: [
      "HTML",
      "CSS",
      "React.js", 
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
    ],
    tools: ["Git", "GitHub", "NPM", "Postman", "Cloudinary"],
  },

  projects: [
    {
      name: "express-jetstart",
      type: "Open-Source CLI",
      techStack: ["Node.js", "TypeScript", "NPM"],
      highlights: [
        "Built and published an open-source CLI on NPM that generates an Express.js project from interactive prompts. 1,300+ total downloads and ~220 weekly downloads.",
        "Lets users choose language (TS/JS), module system (ESM/CommonJS), view engine and database (MongoDB, PostgreSQL, MySQL), then sets up the connection.",
        "Generates an organized structure (controllers, routes, models, middleware, services, config) with .env files.",
        "Automates Git setup and dependency install. Maintained across 10 releases (v1.5.1), MIT license.",
      ],
    },
    {
      name: "Watchly",
      type: "Video Streaming App (MERN + TypeScript)",
      techStack: [
        "React",
        "Redux Toolkit",
        "TanStack Query",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Cloudinary",
      ],
      highlights: [
        "Built JWT auth (register, login, logout, refresh, me) with bcrypt and a dual-token flow; role-based access (user/admin) on frontend and backend.",
        "Built 11 REST APIs (5 auth, 6 video) with validation; admin-only video upload, update and delete via Multer and Cloudinary.",
        "Implemented cursor-based pagination with infinite scroll for the newest-first video feed, plus debounced video search.",
      ],
    },
  ],
achivements:{
    openSource: [
    {
      name: "mx-icons",
      contribution: "PR #59 (Merged)",
      highlights: [
        "Added the JavaScript icon in 6 style variants as React components and registered them in the icon index and metadata.",
        "Merged via pull request and shipped in release v1.1.2.",
      ],
    },
  ],
},
  education: [
    {
      degree: "B.Tech in Electronics and Communication Engineering",
      year: "4th yr",
      score: "CGPA: 7.04",
      institution: "Malla Reddy Institute of Technology and Science, Hyderabad",
      duration: "08/2023-05/2027",
    },
    {
      degree: "Intermediate (MPC)",
      score: "88.5%",
      institution: "Sri Chaitanya Junior College, Hyderabad",
      duration: "06/2021-05/2023",
    },
    {
      degree: "Class X (SSC)",
      score: "CGPA: 9.0",
      institution: "Sri Sai Vidya Niketan High School",
      duration: "2021",
    },
  ],
  certifications: [
    {
      name: "Full Stack Development (MERN)",
      issuer: "Sheryians Coding School",
      date: "2026",
      status: "In Progress",
    },
    {
      name: "React (Basic)",
      issuer: "HackerRank",
      date: "May 2025",
    },
    {
      name: "Entrepreneurship-cum-Skill Development Programme (E-SDP) on Emerging IoT Applications",
      issuer: "MSME Tool Room (CITD), Hyderabad",
      date: "Jul-Sep 2026",
    },
  ],
};
