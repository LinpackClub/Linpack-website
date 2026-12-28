export const SITE = {
  name: "LINPACK",
  fullName: "LINPACK Club",
  subtitle: "MATLAB & Overleaf Club",
  tagline: "COMPUTE · RESEARCH · INNOVATE",
  eyebrow: "COMPUTING / RESEARCH / INNOVATION",
  institution: "VIT Bhopal University",
  campusShort: "VIT BHOPAL",
  address: "Kotri Kalan, Bhopal, MP 466114",
  email: "linpack@vitbhopal.ac.in",
  logo: "/linpack/logo.webp",
  joinFormUrl: "https://forms.gle/KxZrPb5P1ySvwFQs7",
  heroDescription:
    "A technical community at VIT Bhopal exploring computation, research, engineering and emerging technologies.",
  year: "2026",
  copyright: "© 2026 LINPACK Club, VIT Bhopal University.",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/linpack_club_vit_bhopal/" },
    { label: "GitHub", href: "https://github.com/LinpackClub" },
    { label: "X / Twitter", href: "https://twitter.com/linpack_club" },
  ],
};

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Events", href: "/#events" },
  { label: "Ask", href: "/#ask" },
  { label: "Gallery", href: "/gallery" },
  { label: "Team", href: "/team" },
  { label: "Resources", href: "/resources" },
];

export interface AboutPillar {
  id: string;
  title: string;
  accent: string;
  summary: string;
  details: string[];
  image: string;
  href: string;
  cta: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: "01",
    title: "COMPUTATION",
    accent: "MATLAB · Simulink · Numerical Computing",
    summary:
      "Hands-on primers moving students from matrix fundamentals to real-time simulation, data visualization, and optimization pipelines.",
    details: [
      "MATLAB Fundamentals & Scripting",
      "Numerical Analysis & Linear Algebra",
      "Simulink System Modeling",
      "Overleaf & LaTeX Authoring",
    ],
    image: "/linpack/hero-image-2.webp",
    href: "/resources",
    cta: "Explore Resources",
  },
  {
    id: "02",
    title: "RESEARCH",
    accent: "Applied Engineering · Academic Writing",
    summary:
      "Collaborative discussions and literature exploration spanning signal processing, computer vision, autonomous robotics, and clean energy.",
    details: [
      "Signal & Image Processing",
      "Autonomous Robotics & Control",
      "AI-Driven Predictive Maintenance",
      "IEEE / ACM LaTeX Publication Kits",
    ],
    image: "/linpack/image2.webp",
    href: "/resources#research",
    cta: "View Research",
  },
  {
    id: "03",
    title: "ENGINEERING",
    accent: "Hackathons · Rapid Prototyping",
    summary:
      "Flagship hybrid competitions like Hack Matrix and MatlabVerse where teams take architecture decks to live working prototypes.",
    details: [
      "Hack Matrix — Hybrid Hackathon",
      "MatlabVerse — NextWave Challenge",
      "Live Jury Presentations",
      "Verified Digital Certificates",
    ],
    image: "/linpack/hackmatrix.webp",
    href: "/gallery#hack-matrix",
    cta: "See Flagship Events",
  },
  {
    id: "04",
    title: "INNOVATION",
    accent: "Community · Campus Culture",
    summary:
      "High-energy showcases like VITB Got Latent Season 2 bringing 400+ students together through creative challenges and teamwork.",
    details: [
      "VITB Got Latent — Season 2 (400+ attendees)",
      "VIT Got Talent — Inaugural Edition",
      "Unique Hashed Email Ticketing",
      "Cross-Branch Student Collaboration",
    ],
    image: "/linpack/VIT.webp",
    href: "/gallery",
    cta: "Open Gallery",
  },
];
