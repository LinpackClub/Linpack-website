/**
 * LINPACK Club — Official Material & Centralized Data Store
 * Uses real downloaded logos, team portraits, posters, and 32 gallery photos
 * from https://linpack.vercel.app/ inside /public/linpack/.
 */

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
  logo: "/linpack/logo.png",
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
    image: "/linpack/hero-image-2.jpg",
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
    image: "/linpack/image2.jpg",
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
    image: "/linpack/hackmatrix.png",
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
    image: "/linpack/VIT.jpeg",
    href: "/gallery",
    cta: "Open Gallery",
  },
];

export type EventCategory = "Club Event" | "Workshop" | "Competition" | "Research" | "Entertainment";

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: EventCategory;
  time: string;
  venue: string;
  summary: string;
  image: string;
  participants?: string;
  gallerySlug?: string;
  status: "Upcoming" | "Scheduled" | "Completed";
}

export const CALENDAR_EVENTS: CalendarEvent[] = [
  // September 2026 schedule (exact layout matching the reference video!)
  {
    id: "sep-orientation",
    date: "2026-09-05",
    title: "LINPACK Orientation",
    category: "Club Event",
    time: "5:00 PM",
    venue: "VIT Bhopal Auditorium",
    summary:
      "Welcome session introducing incoming members to MATLAB, Overleaf, research circles, and the 2026–27 LINPACK calendar.",
    image: "/linpack/hero-image.jpg",
    participants: "Open to All",
    status: "Scheduled",
  },
  {
    id: "sep-ai-ml",
    date: "2026-09-12",
    title: "AI & Machine Learning",
    category: "Workshop",
    time: "2:00 PM",
    venue: "AB-1 Seminar Hall",
    summary:
      "Hands-on technical session building classification and image-processing pipelines inside MATLAB with live coding exercises.",
    image: "/linpack/hero-image-2.jpg",
    participants: "Registration Soon",
    status: "Scheduled",
  },
  {
    id: "sep-hackathon",
    date: "2026-09-18",
    title: "Hackathon",
    category: "Competition",
    time: "10:00 AM",
    venue: "AR 102 & 103",
    summary:
      "Full-day campus build sprint challenging teams to prototype applied computational solutions and pitch to faculty judges.",
    image: "/linpack/hackmatrix.png",
    participants: "Solo / Duo / Squad",
    gallerySlug: "hack-matrix",
    status: "Scheduled",
  },
  {
    id: "sep-research",
    date: "2026-09-24",
    title: "Research Talk",
    category: "Research",
    time: "6:00 PM",
    venue: "Academic Block 1",
    summary:
      "Guided colloquium covering mathematical modeling, signal processing case studies, and typesetting research papers in Overleaf.",
    image: "/linpack/image4.jpg",
    participants: "Open Session",
    status: "Scheduled",
  },
  // Real past & 2026 events from linpack.vercel.app
  {
    id: "apr-hackmatrix",
    date: "2026-04-03",
    title: "Hack Matrix",
    category: "Competition",
    time: "9:00 AM – 5:30 PM",
    venue: "Audi 1, AB-1 (VIT Bhopal)",
    summary:
      "High-intensity hybrid hackathon with online idea screening (PPT) followed by an offline prototype sprint. Solo ₹69 | Duo ₹89 | Squad ₹119.",
    image: "/linpack/hackmatrix.png",
    participants: "Solo / Duo / Squad",
    gallerySlug: "hack-matrix",
    status: "Completed",
  },
  {
    id: "feb-latent-s2",
    date: "2025-02-22",
    title: "VITB Got Latent — Season 2",
    category: "Entertainment",
    time: "Full Day",
    venue: "VIT Bhopal University Campus",
    summary:
      "Our biggest campus-culture event featuring 400+ attendees across Murder Mystery, Lip Sync Battle, Face Painting, and team games.",
    image: "/linpack/gallery/VITB_Got_Latent_Season_2/1.webp",
    participants: "400+ Attendees",
    gallerySlug: "vitb-got-latent-season-2",
    status: "Completed",
  },
  {
    id: "sep-inaugural",
    date: "2023-09-22",
    title: "Embarking on the Basics of MATLAB",
    category: "Workshop",
    time: "Full Day",
    venue: "VIT Bhopal University Campus",
    summary:
      "LINPACK's inaugural event with hashed email tickets, hands-on MATLAB primer, interactive quizzes, prizes, and participation certificates.",
    image: "/linpack/gallery/Inaugural_Event/1.webp",
    participants: "150+ Attendees",
    gallerySlug: "inaugural-event",
    status: "Completed",
  },
];

export interface GalleryEvent {
  id: string;
  slug: string;
  title: string;
  category: "Competition" | "Educational" | "Entertainment";
  date: string;
  venue: string;
  participants: string;
  duration: string;
  extraStat?: string;
  description: string;
  highlights: string[];
  poster: string;
  photos: string[];
}

const makePhotos = (folder: string) =>
  Array.from({ length: 8 }, (_, i) => `/linpack/gallery/${folder}/${i + 1}.webp`);

export const GALLERY_EVENTS: GalleryEvent[] = [
  {
    id: "01",
    slug: "hack-matrix",
    title: "Hack Matrix",
    category: "Competition",
    date: "April 3, 2026",
    venue: "AB-1 Audi 1, VIT Bhopal",
    participants: "Solo / Duo / Squad",
    duration: "1 Day",
    extraStat: "Hybrid Format",
    description:
      "The campus innovation hub went live with a two-stage hybrid hackathon. Teams passed online idea screening before building live prototypes and presenting to judges on campus. Every participant received an E-certificate.",
    highlights: [
      "Online Idea Screening — PPT covering problem, architecture & stack",
      "Offline Final Hackathon — full-day live prototype sprint",
      "Registration tiers: ₹69 Solo · ₹89 Duo · ₹119 Squad (3–4 Members)",
      "Verified E-certificates for every participating student",
    ],
    poster: "/linpack/hackmatrix.png",
    photos: ["/linpack/hackmatrix.png", "/linpack/hero-image.jpg", "/linpack/hero-image-2.jpg", "/linpack/event2.jpg"],
  },
  {
    id: "02",
    slug: "vitb-got-latent-season-2",
    title: "VITB Got Latent — Season 2",
    category: "Entertainment",
    date: "February 22, 2025",
    venue: "VIT Bhopal University Campus",
    participants: "400+ Participants",
    duration: "1 Day",
    description:
      "LINPACK's largest student-culture showcase uniting 400+ participants across creative stage battles, mystery games, and high-energy community rounds.",
    highlights: [
      "Murder Mystery interactive challenge",
      "Lip Sync Battle & live audience rounds",
      "Face Painting & Ice Cream Fight",
      "Community building across batches",
    ],
    poster: "/linpack/gallery/VITB_Got_Latent_Season_2/1.webp",
    photos: makePhotos("VITB_Got_Latent_Season_2"),
  },
  {
    id: "03",
    slug: "matlabverse-hackathon",
    title: "MatlabVerse: A NextWave Hackathon",
    category: "Competition",
    date: "2024–2025 Edition",
    venue: "VIT Bhopal University Campus",
    participants: "120 Participants",
    duration: "2 Days",
    extraStat: "35 Projects",
    description:
      "Open to students across branches to showcase MATLAB programming creativity. Teams engineered solutions across image processing, data analysis, and machine learning before an expert judging panel.",
    highlights: [
      "35 student projects submitted across engineering tracks",
      "Image processing, data science & machine learning solutions",
      "Evaluated by faculty & peer judging panel",
      "Winners awarded prizes & merit certificates",
    ],
    poster: "/linpack/gallery/MatlabVerse_A_NextWave_Hackathon/1.webp",
    photos: makePhotos("MatlabVerse_A_NextWave_Hackathon"),
  },
  {
    id: "04",
    slug: "vit-got-talent-1",
    title: "VIT Got Talent — I",
    category: "Entertainment",
    date: "2024 Edition",
    venue: "VIT Bhopal University Campus",
    participants: "200 Participants",
    duration: "1 Day",
    description:
      "Multi-round campus showcase powered by unique hashed email tickets and full live stage audio, bringing 200 students together for music, performance, and team fun.",
    highlights: [
      "Blind Fold Race (Round 1) & Pop the Balloons (Round 2)",
      "Karaoke Battle (Round 3): Word Play, Impersonation & Guess the Song",
      "Lip Sync Battle (Round 4) & Face Painting (Round 5)",
    ],
    poster: "/linpack/gallery/VIT_Go_Talent/1.webp",
    photos: makePhotos("VIT_Go_Talent"),
  },
  {
    id: "05",
    slug: "inaugural-event",
    title: "Embarking on the Basics of MATLAB",
    category: "Educational",
    date: "September 22, 2023",
    venue: "VIT Bhopal University Campus",
    participants: "150 Participants",
    duration: "1 Day",
    description:
      "LINPACK Club's founding workshop introduced 150 students to MATLAB fundamentals—starting with unique hashed email tickets and concluding with quizzes, prizes, and verified participation certificates.",
    highlights: [
      "Unique hashed event tickets distributed via college mail IDs",
      "Hands-on MATLAB fundamentals & live lab exercises",
      "Interactive technical quizzes and Q&A",
      "Prize distribution & verified participation certificates",
    ],
    poster: "/linpack/gallery/Inaugural_Event/1.webp",
    photos: makePhotos("Inaugural_Event"),
  },
];

export interface ResearchDomain {
  id: string;
  domain: string;
  summary: string;
  image: string;
  href: string;
}

export const RESEARCH_DOMAINS: ResearchDomain[] = [
  {
    id: "01",
    domain: "Signal Processing",
    summary: "Advancing wildlife conservation through open-source data visualization and animal movement tracking.",
    image: "/linpack/animal.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/open-source-app-tracks-and-maps-animal-movement-data.html",
  },
  {
    id: "02",
    domain: "Image Processing",
    summary: "Single-photon camera technology enabling extreme data acquisition for next-gen computer vision.",
    image: "/linpack/image2.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/single-photon-camera-enables-extreme-data-acquisition-for-computer-vision-applications.html",
  },
  {
    id: "03",
    domain: "Robotics",
    summary: "Autonomous battery-powered electric rail systems transforming freight safety and efficiency.",
    image: "/linpack/image3.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/autonomous-battery-powered-electric-vehicles-on-railroad-tracks-move-freight.html",
  },
  {
    id: "04",
    domain: "AI / Control Systems",
    summary: "Model-based design embedding AI predictive maintenance algorithms into electrical systems.",
    image: "/linpack/image4.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/model-based-design-and-code-generation-embed-ai-powered-predictive-maintenance-algorithms-in-electrical-systems.html",
  },
  {
    id: "05",
    domain: "Green Technology",
    summary: "Hydrogen fuel cell simulation bringing clean power to modern transportation systems.",
    image: "/linpack/water.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/hydrogen-fuel-cell-development-brings-clean-power-to-transportation.html",
  },
  {
    id: "06",
    domain: "Academia",
    summary: "Cloud-based Docker containers helping students master mathematical modeling interactively.",
    image: "/linpack/image5.jpg",
    href: "https://in.mathworks.com/company/mathworks-stories/cloud-based-docker-containers-help-mit-students-with-mathematical-modeling.html",
  },
];

export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  phone?: string;
  regNo?: string;
  image: string;
  objectPosition?: string;
  isCutout?: boolean;
  isFaculty?: boolean;
}

export const TEAM: TeamMember[] = [
  {
    id: "faculty-coordinator",
    index: "00",
    name: "Dr. Benevatho Jaison",
    role: "Faculty Coordinator",
    bio: "Guiding LINPACK Club with expertise and vision, fostering mathematical innovation and academic excellence.",
    email: "benevatho.jaison@vitbhopal.ac.in",
    image: "/linpack/scroller1.webp",
    objectPosition: "50% 18%",
    isFaculty: true,
  },
  {
    id: "president",
    index: "01",
    name: "Amit Bankey",
    role: "President",
    bio: "Supporting leadership and driving initiatives, ensuring smooth operations and execution across club events.",
    email: "amit.23bcg10132@vitbhopal.ac.in",
    phone: "+91 93038 67773",
    regNo: "23BCG10132",
    image: "/linpack/scroller3.webp",
    objectPosition: "50% 35%",
  },
  {
    id: "vice-president",
    index: "02",
    name: "Aastha Patel",
    role: "Vice President",
    bio: "Managing operations and communications, coordinating events and member engagement.",
    email: "aastha.23bce10398@vitbhopal.ac.in",
    phone: "+91 78620 33991",
    regNo: "23BCE10398",
    image: "/linpack/scroller4.webp",
    objectPosition: "50% 18%",
  },
  {
    id: "general-secretary",
    index: "03",
    name: "Om Kumar Singh",
    role: "General Secretary",
    bio: "Assisting in coordination and event planning, supporting administrative functions and logistics.",
    email: "kumar.23bai10076@vitbhopal.ac.in",
    phone: "+91 70049 18026",
    regNo: "23BAI10076",
    image: "/linpack/scroller5.webp",
    objectPosition: "50% 15%",
    isCutout: true,
  },
  {
    id: "joint-secretary",
    index: "04",
    name: "Ishan Rai",
    role: "Joint Secretary",
    bio: "Coordinating club activities, outreach, and member engagement across campus.",
    email: "ishan.23bce11718@vitbhopal.ac.in",
    phone: "+91 86010 45471",
    regNo: "23BCE11718",
    image: "/linpack/scroller6.jpeg",
    objectPosition: "50% 22%",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  department: string;
  image?: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "The MATLAB tutorials were incredibly helpful in getting me up to speed with numerical computing. I can now analyze data more efficiently thanks to the club.",
    name: "Ayush Pandey",
    role: "Computer Science Student",
    department: "CSE Department",
    image: "/linpack/Ayush.jpeg",
    initials: "AP",
  },
  {
    id: "2",
    quote:
      "The hands-on approach of the club's MATLAB workshops really helped solidify my understanding. I'm now confident using it for my projects and assignments.",
    name: "Abhinav Singh",
    role: "Engineering Student",
    department: "Computational Engineering",
    image: "/linpack/Abhinav.jpeg",
    initials: "AS",
  },
  {
    id: "3",
    quote:
      "Learning LaTeX with Overleaf through the club's tutorials was a game-changer for my academic writing. My reports and papers look so much more professional now!",
    name: "Himanshu Jha",
    role: "Research Assistant",
    department: "Mathematics Department",
    initials: "HJ",
  },
  {
    id: "4",
    quote:
      "I used to struggle with formatting my research papers. The Overleaf tutorials from the club made the entire process so much easier and less time-consuming.",
    name: "Khilesh Bhangale",
    role: "Graduate Student",
    department: "Applied Mathematics",
    initials: "KB",
  },
];

export interface ResourceItem {
  id: string;
  category: "MATLAB" | "Overleaf & LaTeX" | "Templates" | "Event Kits";
  title: string;
  format: string;
  description: string;
  href: string;
  status: "Ready" | "Coming Soon";
}

export const RESOURCES: ResourceItem[] = [
  {
    id: "r1",
    category: "MATLAB",
    title: "MATLAB Onramp & Core Cheat Sheet",
    format: "Official Guide",
    description: "Essential matrix syntax, indexing, plotting, and script structure for first-year and intermediate learners.",
    href: "https://matlabacademy.mathworks.com/",
    status: "Ready",
  },
  {
    id: "r2",
    category: "MATLAB",
    title: "Signal & Image Processing Starter Pack",
    format: "Workshop Notes",
    description: "Annotated .m notebooks covering FFT analysis, edge detection, filtering, and basic segmentation.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
  {
    id: "r3",
    category: "Overleaf & LaTeX",
    title: "Learn LaTeX in 30 Minutes",
    format: "Overleaf Docs",
    description: "Fast-track tutorial covering document structure, math mode, figures, tables, and BibTeX references.",
    href: "https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes",
    status: "Ready",
  },
  {
    id: "r4",
    category: "Templates",
    title: "IEEE Conference Paper Starter Template",
    format: "LaTeX Template",
    description: "Pre-configured two-column research template with citation setup and clean equation formatting.",
    href: "https://www.overleaf.com/gallery/tagged/ieee-official",
    status: "Ready",
  },
  {
    id: "r5",
    category: "Templates",
    title: "Minimalist Academic Resume & Lab Report",
    format: "Overleaf Kit",
    description: "LINPACK-curated single-page resume and university lab report boilerplate.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
  {
    id: "r6",
    category: "Event Kits",
    title: "Hack Matrix & MatlabVerse Deck Archive",
    format: "Slide Archive",
    description: "Sample problem statements, screening PPT outlines, and E-certificate verification guidelines.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
];

export const SUGGESTED_QUERIES = [
  "What events are coming up?",
  "Tell me about Linpack research",
  "What workshops does Linpack conduct?",
  "How can I join Linpack?",
];

/** Local intelligent knowledge engine for the ASK LINPACK query console */
export function answerLinpackQuery(rawQuery: string): string {
  const q = rawQuery.toLowerCase();

  if (q.includes("workshop") || q.includes("matlab") || q.includes("overleaf") || q.includes("latex")) {
    return "LINPACK conducts hands-on workshops on MATLAB fundamentals, numerical computing, Simulink modeling, Signal & Image Processing, and Overleaf / LaTeX academic paper formatting (IEEE templates, BibTeX, Beamer slides). Highlights include our founding workshop 'Embarking on the Basics of MATLAB' (150+ attendees) and upcoming AI & Machine Learning sessions scheduled for September 2026.";
  }
  if (q.includes("research") || q.includes("signal") || q.includes("robot") || q.includes("green")) {
    return "Our research track explores 6 core domains powered by mathematical modeling: Signal Processing, Image Processing, Autonomous Robotics, AI & Control Systems (predictive maintenance), Green Technology (hydrogen fuel cells), and Cloud-Based Academic Modeling. Browse all curated case studies on the Resources page.";
  }
  if (q.includes("event") || q.includes("upcoming") || q.includes("calendar") || q.includes("hack")) {
    return "Our 2026 lineup features LINPACK Orientation (Sep 5), AI & Machine Learning Workshop (Sep 12), Hackathon (Sep 18), and Research Talk (Sep 24). Past flagship editions include Hack Matrix (April 3, 2026), VITB Got Latent Season 2 (400+ attendees), MatlabVerse NextWave Hackathon (120 participants, 35 projects), VIT Got Talent I, and our Inaugural MATLAB Workshop.";
  }
  if (q.includes("join") || q.includes("member") || q.includes("register") || q.includes("apply")) {
    return "Students from any branch at VIT Bhopal University can join LINPACK Club! Use the official registration form (forms.gle/KxZrPb5P1ySvwFQs7) accessible from the 'JOIN' button in the top bar, or email us at linpack@vitbhopal.ac.in for collaborations and workshop inquiries.";
  }
  if (q.includes("team") || q.includes("president") || q.includes("faculty") || q.includes("lead")) {
    return "LINPACK Club is guided by Faculty Coordinator Dr. Benevatho Jaison and led by President Amit Bankey, Vice President Aastha Patel, General Secretary Om Kumar Singh, and Joint Secretary Ishan Rai. Visit the Team page for full bios and contact details.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("address") || q.includes("where")) {
    return "You can reach LINPACK Club at linpack@vitbhopal.ac.in. We are based at VIT Bhopal University, Kotri Kalan, Bhopal, MP 466114. Follow us on Instagram (@linpack_club_vit_bhopal), GitHub (github.com/LinpackClub), and X (@linpack_club).";
  }
  return "LINPACK Club is the official MATLAB & Overleaf technical community at VIT Bhopal University (Est. 2023). Ask me about upcoming events, Hack Matrix, MatlabVerse, workshops, research domains, leadership team, or how to join—or explore our Event Calendar, Gallery, and Resources pages directly.";
}
