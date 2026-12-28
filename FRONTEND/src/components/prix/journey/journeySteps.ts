export interface JourneyStep {
  num: string;
  title: string;
  badge: string;
  desc: string;
  image: string;
  metric: string;
  code: string;
}

export const STEP_DURATION = 5200;

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    num: "01",
    title: "Learn MATLAB & Overleaf",
    badge: "Workshop Track",
    desc: "Start with our hands-on primers covering matrix computation, plotting, simulations, and publication-ready LaTeX authoring.",
    image: "/linpack/hero-image-2.webp",
    metric: "150+ attendees at Inaugural Primer",
    code: "hsvImage = rgb2hsv(inputFrame);",
  },
  {
    num: "02",
    title: "Build in Live Labs",
    badge: "Guided Sessions",
    desc: "Join campus coding halls with peers and mentors to debug scripts, build signal-processing pipelines, and solve engineering problems.",
    image: "/linpack/hero-image.webp",
    metric: "10+ technical workshops hosted",
    code: "signal_fft = abs(fft(sample));",
  },
  {
    num: "03",
    title: "Compete & Prototype",
    badge: "Flagship Hackathons",
    desc: "Take your architecture deck from online screening to a live working prototype at Hack Matrix and MatlabVerse.",
    image: "/linpack/hackmatrix.webp",
    metric: "35+ projects shipped across teams",
    code: "hack_matrix --round=final --team=squad",
  },
  {
    num: "04",
    title: "Grow the Community",
    badge: "Campus Culture",
    desc: "Technical rigor meets high-energy campus showcases like VITB Got Latent Season 2 with 400+ students.",
    image: "/linpack/gallery/VITB_Got_Latent_Season_2/1.webp",
    metric: "400+ attendees in a single day",
    code: 'linpack.community.connect("VITB");',
  },
];
