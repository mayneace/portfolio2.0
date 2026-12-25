export type Project = {
  title: string;
  description: string;
  tech: string[];
  industry: string;
  /** Cloudinary public ID or absolute image URL. */
  image?: string;
  liveUrl?: string;
};

// Edit this server-owned list to update the projects returned by GET /api/projects.
export const projects: Project[] = [
  {
    title: "Audiophile🎧 — TypeScript MERN Stack E-Commerce",
    description:
      "A full-stack e-commerce application for premium audio equipment, rebuilt from JavaScript to **TypeScript** using the MERN stack",
    tech: [
      "React",
      "HTML5",
      "TailwindCSS",
      "TypeScript",
      "MongoDB",
      "Express",
      "Node.js",
    ],
    industry: "E-commerce & Consumer Electronics",
    image:
      "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1798047959/audiophile.png",
    liveUrl: "https://audiophilefinale.vercel.app/",
  },
  {
    title:
      "All Countries🗺️ — REST Countries API explorer with color theme switcher",
    description:
      "Displays all countries on a homepage as cards, each showing the flag, population, region, and capital, lets users search & filter for a country by name & region, supports light/dark mode",
    tech: ["React", "HTML5", "TailwindCSS", "TypeScript", "API"],
    industry: "Travel & Geography",
    image:
      "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1798047958/allcoutries.jpg",
    liveUrl: "https://allcountries-plum.vercel.app/",
  },
  {
    title: "Space Tourism🌍 — Multi-Page Web Application",
    description:
      "A sleek, fully responsive multi-page website designed for a fictional space tourism agency. Built with a focus on immersive user experience, modern layout trends, and seamless navigation across celestial destinations, crew profiles, and cutting-edge technology.",
    tech: ["React", "HTML5", "TailwindCSS", "TypeScript"],
    industry: "Travel & Tourism",
    image:
      "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1798047959/wudjsbv8g93aarlhvbud.jpg",
    liveUrl: "https://spacetour-delta.vercel.app/",
  },
  {
    title: "Age Calculator App 🧮",
    description:
      "A responsive date-of-birth calculator that computes a user's exact age in years, months, and days from a submitted date.",
    tech: ["JavaScript", "CSS", "HTML5"],
    industry: "Lifestyle & Personal Utility",
    image:
      "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1798047958/age.jpg",
    liveUrl: "https://age-calculator-sage-seven.vercel.app/",
  },
  {
    title: "Quote Generator Web App 💭",
    description:
      "A minimalist single-page application built to deliver fresh, inspirational advice at the click of a button. Designed based on Frontend Mentor challenges, this project focuses on API integration, responsive visual hierarchy, and polished user interaction.",
    tech: ["JavaScript", "React", "API", "HTML5"],
    industry: "Lifestyle & Personal Growth",
    image:
      "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1798047958/syo43ktrlu3huqaqye2c.jpg",
    liveUrl: "https://advice-two-beta.vercel.app/",
  },
];
