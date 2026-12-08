import {
  Blocks,
  Braces,
  Code2,
  Globe2,
  Wrench,
} from "lucide-react";

export const profile = {
  name: "Suman Chandra Das",
  role: "Frontend Developer",
  location: "Dhaka, Bangladesh",
  email: "sumonchandradas1010@gmail.com",
  phone: "+880 1634 252682",
  phoneLink: "+8801634252682",
  github: "https://github.com/suman-das-dev",
  linkedin: "https://www.linkedin.com/in/suman-chandra-das-72600a22b/",
  portrait: "/suman-chandra-das.webp",
};

export const skills = [
  {
    title: "Languages",
    icon: Code2,
    description: "The building blocks I use every day.",
    items: ["JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    icon: Braces,
    description: "From reusable components to complete interfaces.",
    items: ["React", "React Router", "Tailwind CSS", "shadcn/ui", "dnd-kit"],
  },
  {
    title: "State & data",
    icon: Blocks,
    description: "Predictable state and dependable API integrations.",
    items: ["Redux Toolkit", "RTK Query", "Context API", "REST APIs", "Axios"],
  },
  {
    title: "Forms & i18n",
    icon: Globe2,
    description: "Validated forms and localized experiences.",
    items: ["React Hook Form", "Yup", "i18next"],
  },
  {
    title: "Tools",
    icon: Wrench,
    description: "Tools for design, delivery, and collaboration.",
    items: ["Git", "GitHub", "Vite", "Firebase", "Figma", "Postman"],
  },
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Driosoft",
    location: "Dhaka, Bangladesh",
    period: "Apr 2025 – Oct 2026",
    summary:
      "Built and maintained the production frontend of link.pro, owning features from planning and API integration through release.",
    highlights: [
      "Managed global and server state with Redux Toolkit and RTK Query; used Context API and custom hooks for local UI state.",
      "Improved load and render performance with code-splitting, lazy loading, and memoization.",
      "Worked with backend, design, and QA teams on requirements, reviews, and production UI fixes.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Softtech Solution",
    location: "Dhaka, Bangladesh",
    period: "Nov 2024 – Feb 2025",
    summary:
      "Contributed frontend features to enterprise applications, partnering with product managers and backend developers.",
    highlights: [
      "Developed reusable UI components for a multi-tenant application.",
      "Contributed to Ethereum integration for Web3-enabled product features.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    title: "link.pro",
    category: "CLIENT PROJECT · SAAS FRONTEND",
    description:
      "A platform for branded short links, dynamic QR codes, link-in-bio pages, analytics, billing, and admin tools. I built the frontend; the client developed the Laravel backend.",
    preview: "linkpro",
    previewLabel: "linkpro.driosoft.com",
    href: "https://linkpro.driosoft.com/",
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "React Router",
      "React Hook Form",
      "Yup",
      "Tailwind CSS",
      "shadcn/ui",
      "dnd-kit",
      "i18next",
      "Vite",
      "REST APIs",
    ],
    highlights: [
      "Dynamic QR-code flows with 11 content types and validated forms.",
      "Drag-and-drop bio-page builder with 10 block types, templates, draft/publish, and live previews.",
      "Payment flows, click/scan analytics, localization, and admin tools.",
    ],
  },
  {
    number: "02",
    title: "Real Estate Platform",
    category: "PROPERTY LISTINGS · FRONTEND",
    description:
      "A responsive property platform with interactive image galleries, Google Maps integration, and dynamic listings.",
    preview: "realestate",
    previewLabel: "real-estate-cms-00.netlify.app",
    href: "https://real-estate-cms-00.netlify.app/",
    github: "https://github.com/suman-das-dev/Real-Estate-website",
    stack: ["React", "Axios", "React Router", "Google Maps API"],
    highlights: [
      "Created modular property listing pages powered by Axios.",
      "Integrated interactive image galleries and Google Maps.",
      "Added custom animations and smooth client-side navigation.",
    ],
  },
];
