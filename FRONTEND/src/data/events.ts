export type EventCategory =
  | "Club Event"
  | "Workshop"
  | "Competition"
  | "Research"
  | "Entertainment";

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
  {
    id: "sep-orientation",
    date: "2026-09-05",
    title: "LINPACK Orientation",
    category: "Club Event",
    time: "5:00 PM",
    venue: "VIT Bhopal Auditorium",
    summary:
      "Welcome session introducing incoming members to MATLAB, Overleaf, research circles, and the 2026–27 LINPACK calendar.",
    image: "/linpack/hero-image.webp",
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
    image: "/linpack/hero-image-2.webp",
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
    image: "/linpack/hackmatrix.webp",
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
    image: "/linpack/image4.webp",
    participants: "Open Session",
    status: "Scheduled",
  },
  {
    id: "apr-hackmatrix",
    date: "2026-04-03",
    title: "Hack Matrix",
    category: "Competition",
    time: "9:00 AM – 5:30 PM",
    venue: "Audi 1, AB-1 (VIT Bhopal)",
    summary:
      "High-intensity hybrid hackathon with online idea screening (PPT) followed by an offline prototype sprint. Solo ₹69 | Duo ₹89 | Squad ₹119.",
    image: "/linpack/hackmatrix.webp",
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
    poster: "/linpack/hackmatrix.webp",
    photos: [
      "/linpack/hackmatrix.webp",
      "/linpack/hero-image.webp",
      "/linpack/hero-image-2.webp",
      "/linpack/event2.webp",
    ],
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
