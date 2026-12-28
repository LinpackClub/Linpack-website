import {
  CheckCircle2,
  Code2,
  GitBranch,
  Github,
  type LucideIcon,
} from "lucide-react";

export interface HeroNode {
  id: string;
  label: string;
  value: string;
  metricTitle: string;
  sub: string;
  x: number;
  y: number;
  Icon: LucideIcon;
}

export const HERO_NODES: HeroNode[] = [
  {
    id: "github",
    label: "GITHUB",
    value: "870+",
    metricTitle: "Participants reached",
    sub: "Workshops, Hack Matrix & MatlabVerse",
    x: 200,
    y: 162,
    Icon: Github,
  },
  {
    id: "research",
    label: "RESEARCH",
    value: "10+",
    metricTitle: "Technical workshops",
    sub: "MATLAB primers & IEEE LaTeX labs",
    x: 616,
    y: 158,
    Icon: GitBranch,
  },
  {
    id: "code",
    label: "MATLAB",
    value: "35+",
    metricTitle: "Projects shipped",
    sub: "Signal, vision & control prototypes",
    x: 192,
    y: 356,
    Icon: Code2,
  },
  {
    id: "verified",
    label: "OVERLEAF",
    value: "50+",
    metricTitle: "Active members",
    sub: "Cross-branch engineering community",
    x: 626,
    y: 354,
    Icon: CheckCircle2,
  },
];
