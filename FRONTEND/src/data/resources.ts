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
    summary:
      "Advancing wildlife conservation through open-source data visualization and animal movement tracking.",
    image: "/linpack/animal.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/open-source-app-tracks-and-maps-animal-movement-data.html",
  },
  {
    id: "02",
    domain: "Image Processing",
    summary:
      "Single-photon camera technology enabling extreme data acquisition for next-gen computer vision.",
    image: "/linpack/image2.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/single-photon-camera-enables-extreme-data-acquisition-for-computer-vision-applications.html",
  },
  {
    id: "03",
    domain: "Robotics",
    summary:
      "Autonomous battery-powered electric rail systems transforming freight safety and efficiency.",
    image: "/linpack/image3.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/autonomous-battery-powered-electric-vehicles-on-railroad-tracks-move-freight.html",
  },
  {
    id: "04",
    domain: "AI / Control Systems",
    summary:
      "Model-based design embedding AI predictive maintenance algorithms into electrical systems.",
    image: "/linpack/image4.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/model-based-design-and-code-generation-embed-ai-powered-predictive-maintenance-algorithms-in-electrical-systems.html",
  },
  {
    id: "05",
    domain: "Green Technology",
    summary:
      "Hydrogen fuel cell simulation bringing clean power to modern transportation systems.",
    image: "/linpack/water.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/hydrogen-fuel-cell-development-brings-clean-power-to-transportation.html",
  },
  {
    id: "06",
    domain: "Academia",
    summary:
      "Cloud-based Docker containers helping students master mathematical modeling interactively.",
    image: "/linpack/image5.webp",
    href: "https://in.mathworks.com/company/mathworks-stories/cloud-based-docker-containers-help-mit-students-with-mathematical-modeling.html",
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
    description:
      "Essential matrix syntax, indexing, plotting, and script structure for first-year and intermediate learners.",
    href: "https://matlabacademy.mathworks.com/",
    status: "Ready",
  },
  {
    id: "r2",
    category: "MATLAB",
    title: "Signal & Image Processing Starter Pack",
    format: "Workshop Notes",
    description:
      "Annotated .m notebooks covering FFT analysis, edge detection, filtering, and basic segmentation.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
  {
    id: "r3",
    category: "Overleaf & LaTeX",
    title: "Learn LaTeX in 30 Minutes",
    format: "Overleaf Docs",
    description:
      "Fast-track tutorial covering document structure, math mode, figures, tables, and BibTeX references.",
    href: "https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes",
    status: "Ready",
  },
  {
    id: "r4",
    category: "Templates",
    title: "IEEE Conference Paper Starter Template",
    format: "LaTeX Template",
    description:
      "Pre-configured two-column research template with citation setup and clean equation formatting.",
    href: "https://www.overleaf.com/gallery/tagged/ieee-official",
    status: "Ready",
  },
  {
    id: "r5",
    category: "Templates",
    title: "Minimalist Academic Resume & Lab Report",
    format: "Overleaf Kit",
    description:
      "LINPACK-curated single-page resume and university lab report boilerplate.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
  {
    id: "r6",
    category: "Event Kits",
    title: "Hack Matrix & MatlabVerse Deck Archive",
    format: "Slide Archive",
    description:
      "Sample problem statements, screening PPT outlines, and E-certificate verification guidelines.",
    href: "https://github.com/LinpackClub",
    status: "Coming Soon",
  },
];
