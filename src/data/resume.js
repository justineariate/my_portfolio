import { portfolio } from "./portfolio.js";

const { contact } = portfolio;

export const resume = {
  headline: "Information Technology Student & Developer",
  updated: "November 2026",
  summary:
    "Information Technology student with hands-on experience building web and mobile applications. Comfortable across front-end interfaces, databases, and API integrations, with a focus on turning ideas into practical, user-friendly products.",
  contact: {
    location: contact.location,
    phone: contact.phone,
    email: contact.email,
    links: contact.socials.map(({ label, href }) => ({ label, href })),
  },
  education: [
    {
      school: "ACTS Computer College",
      location: "Sta. Cruz, Laguna",
      degree: "Bachelor of Science in Information Technology",
      period: "2023 — Expected May 2028",
      bullets: [
        "Relevant coursework: Web Development, Database Management, Networking, Systems Analysis, and Object-Oriented Programming.",
        "Developed multiple web and mobile applications as part of academic projects, focusing on user experience and functionality.",
        "Explored AI automation and its applications in software development, enhancing project efficiency and innovation.",
      ],
    },
  ],
  experience: [
    {
      role: "On-the-Job Training",
      company: "PNP Nagcarlan, Laguna Office",
      period: "2024",
      bullets: [
        "Encoded, edited, and printed office documents while maintaining accurate digital records.",
        "Organized and filed documents and kept the office logbook up to date.",
        "Supported day-to-day administrative workflows and collaborated with office staff.",
      ],
    },
  ],
  projects: [
    {
      name: "AI FoodFind",
      subtitle: "AI-powered food discovery and ordering application",
      period: "2026",
      stack: "Flutter · Dart · Firebase · Google Gemini AI · Google Places & Maps API",
      bullets: [
        "Built an AI recommendation flow that turns a craving into nearby meal suggestions.",
        "Implemented restaurant discovery, cart, ordering, and live delivery tracking.",
        "Connected Firebase services with Google Gemini, Places, and Maps APIs.",
      ],
    },
    {
      name: "Lowland Attendance System",
      subtitle: "Web-based attendance tracking and reporting system",
      period: "2025",
      stack: "PHP · MySQL · JavaScript · HTML · CSS",
      bullets: [
        "Built time-in/time-out tracking with automatically captured timestamps.",
        "Added a live attendance dashboard with late and absence detection.",
        "Generated exportable daily and monthly attendance reports.",
      ],
    },
    {
      name: "Living by Faith Community Church",
      subtitle: "Responsive Living by Faith Community Church website with announcements and schedules",
      period: "2026",
      stack: "React.js · Vite · Tailwind CSS · PHP · MySQL · JavaScript · HTML",
      bullets: [
        "Designed a responsive, welcoming site covering services, ministries, and events.",
        "Built announcement and schedule sections backed by a MySQL database.",
        "Focused on mobile-first layout, clear navigation, and accessible contrast.",
      ],
    },
  ],
  skills: [
    {
      label: "Languages",
      items: ["JavaScript", "Java", "HTML", "CSS", "PHP", "Dart"],
    },
    {
      label: "Frameworks & Libraries",
      items: ["React.js", "Node.js", "Tailwind CSS", "Vite", "Flutter"],
    },
    {
      label: "Tools & Platforms",
      items: ["Git", "GitHub", "Vercel", "Netlify", "InfinityFree", "Visual Studio Code", "Cloudflare", "Google Analytics"],
    },
    {
      label: "Databases",
      items: ["MySQL", "Oracle", "Firebase", "MongoDB", "Supabase"],
    },
  ],
};

export const resumeFile = {
  name: "Justine-Ariate-Resume.pdf",
  path: "/Justine-Ariate-Resume.pdf",
};
