export interface TrackCardData {
  index: string;
  tagClass: string;
  tag: string;
  titleBefore: string;
  titleAfter: string;
  body: string;
  chips: string[];
  href: string;
  diagram: "wave" | "latex" | "orbit" | "bars";
}

export const TRACK_CARDS: TrackCardData[] = [
  {
    index: "01",
    tagClass: "citron",
    tag: "Computation",
    titleBefore: "Master ",
    titleAfter: " from scratch.",
    body: "Move beyond classroom theory into matrix algebra, plotting, Simulink modeling, and numerical problem solving.",
    chips: ["matlab", "simulink", "linear-algebra", "plotting"],
    href: "/resources",
    diagram: "wave",
  },
  {
    index: "02",
    tagClass: "peach",
    tag: "Overleaf & LaTeX",
    titleBefore: "Typeset ",
    titleAfter: " that stands out.",
    body: "Build IEEE & ACM conference papers, Beamer slides, and BibTeX bibliographies without wrestling formatting bugs.",
    chips: ["overleaf", "latex", "ieee-template", "bibtex"],
    href: "/resources",
    diagram: "latex",
  },
  {
    index: "03",
    tagClass: "framed",
    tag: "Hackathons",
    titleBefore: "Ship fast at ",
    titleAfter: " sprints.",
    body: "Online idea screening followed by full-day live prototyping across Hack Matrix and MatlabVerse with jury demos.",
    chips: ["hack-matrix", "matlabverse", "prototyping", "e-certs"],
    href: "/gallery",
    diagram: "orbit",
  },
  {
    index: "04",
    tagClass: "citron",
    tag: "Research",
    titleBefore: "Explore ",
    titleAfter: " in the wild.",
    body: "Six applied tracks covering Signal Processing, Computer Vision, Robotics, AI Control Systems, Green Tech, and Cloud Academia.",
    chips: ["signals", "vision", "robotics", "hydrogen"],
    href: "/resources#research",
    diagram: "bars",
  },
];
