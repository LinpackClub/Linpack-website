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
