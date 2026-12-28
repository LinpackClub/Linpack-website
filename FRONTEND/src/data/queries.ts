export const SUGGESTED_QUERIES = [
  "What events are coming up?",
  "Tell me about past events",
  "About LINPACK Club",
  "What workshops does Linpack conduct?",
  "How can I join Linpack?",
];

/** Local fallback knowledge engine for the ASK LINPACK query console */
export function answerLinpackQuery(rawQuery: string): string {
  const q = rawQuery.toLowerCase();

  if (q.includes("past") || q.includes("previous") || q.includes("masti") || q.includes("history")) {
    return [
      "**1. Masti Mania 2026**",
      "- **Date & Time:** Dec 4 & 5, 2026 · 12:00 PM – 5:00 PM",
      "- **Venue:** In front of Mayuri, VIT Bhopal",
      "- **Highlights:** Arm Wrestling, Push-up Challenge (with performance discounts), Memory Challenge, Blindfold Challenge, Guess the Word",
      "- **Registration Fee:** ₹29/- (included push-up discounts and freebies such as Jhumkas)",
      "- **Archive Form:** [Masti Mania 2026 Form](https://docs.google.com/forms/d/e/1FAIpQLSfQfLGloREgfXCugMAlwB1oqUJb52hwVdjiUPUgXGxvrdwQBg/viewform)",
      "",
      "**2. Hack Matrix**",
      "- **Date & Time:** April 3, 2026 · 9:00 AM – 5:30 PM",
      "- **Venue:** AB-1 Audi 1, VIT Bhopal",
      "- **Format:** Two-stage hybrid hackathon — Online PPT idea screening followed by an offline prototype sprint",
      "- **Registration Fees:** ₹69 Solo · ₹89 Duo · ₹119 Squad (3–4 members)",
      "- **Certificates:** E-certificates issued to all participants",
      "",
      "**3. VITB Got Latent — Season 2**",
      "- **Date:** Feb 22, 2025 · VIT Bhopal Campus",
      "- **Highlights:** Campus-culture showcase with 400+ attendees across Murder Mystery, Lip Sync Battle, Face Painting, and team games",
      "",
      "**4. MatlabVerse: A NextWave Hackathon**",
      "- **Period:** 2024–2025 (2-day event) · VIT Bhopal Campus",
      "- **Highlights:** MATLAB competition with 120 participants and 35 student projects in image processing, data science, and machine learning",
      "",
      "**5. VIT Got Talent — I**",
      "- **Year:** 2024 · VIT Bhopal Campus",
      "- **Highlights:** Multi-round campus entertainment showcase with 200 participants and hashed email ticketing",
      "",
      "**6. Embarking on the Basics of MATLAB**",
      "- **Date:** Sep 22, 2023 · VIT Bhopal Campus",
      "- **Highlights:** LINPACK's inaugural workshop with 150+ attendees, hands-on MATLAB exercises, quizzes, prizes, and participation certificates",
    ].join("\n");
  }
  if (q.includes("about linpack") || q.includes("club detail") || q.includes("what is linpack")) {
    return [
      "### About LINPACK Club",
      "- **Overview:** LINPACK Club (MATLAB & Overleaf Club) is a student technical community at VIT Bhopal University (Est. 2023), Kotri Kalan, Bhopal, MP 466114.",
      "- **Focus Areas:** MATLAB numerical computing, Simulink modeling, Overleaf / LaTeX academic paper authoring, hackathons, and campus events.",
      "- **Research Domains:** Signal Processing, Image Processing, Autonomous Robotics, AI / Control Systems, Green Technology, and Academia.",
      "- **Student Leadership:** President Amit Bankey · Vice President Aastha Patel · General Secretary Om Kumar Singh · Joint Secretary Ishan Rai.",
      "- **Contact:** Reach out to a Student Coordinator at linpack@vitbhopal.ac.in or join via [Registration Form](https://forms.gle/KxZrPb5P1ySvwFQs7).",
    ].join("\n");
  }
  if (q.includes("workshop") || q.includes("matlab") || q.includes("overleaf") || q.includes("latex")) {
    return "LINPACK conducts hands-on workshops on MATLAB fundamentals, numerical computing, Simulink modeling, Signal & Image Processing, and Overleaf / LaTeX academic paper formatting (IEEE templates, BibTeX, Beamer slides). Highlights include our founding workshop 'Embarking on the Basics of MATLAB' (150+ attendees).";
  }
  if (q.includes("research") || q.includes("signal") || q.includes("robot") || q.includes("green")) {
    return "Our research track explores 6 core domains powered by mathematical modeling: Signal Processing, Image Processing, Autonomous Robotics, AI & Control Systems (predictive maintenance), Green Technology (hydrogen fuel cells), and Cloud-Based Academic Modeling. Browse all curated case studies on the Resources page.";
  }
  if (q.includes("upcoming") || q.includes("coming up") || q.includes("next event") || q.includes("future")) {
    return "No upcoming events have been officially decided or scheduled yet. Stay tuned on Instagram (@linpack_club_vit_bhopal) and X (@linpack_club), or reach out to a Student Coordinator at linpack@vitbhopal.ac.in for updates—or ask about our past events!";
  }
  if (q.includes("event") || q.includes("calendar") || q.includes("hack")) {
    return "No upcoming events are finalized yet. Our past events include Masti Mania 2026 (Dec 4–5, 2026), Hack Matrix (April 3, 2026), VITB Got Latent Season 2 (400+ attendees), MatlabVerse NextWave Hackathon (120 participants, 35 projects), VIT Got Talent I (200 participants), and our Inaugural MATLAB Workshop (150+ attendees).";
  }
  if (q.includes("join") || q.includes("member") || q.includes("register") || q.includes("apply")) {
    return "Students from any branch at VIT Bhopal University can join LINPACK Club! Use the official registration form (https://forms.gle/KxZrPb5P1ySvwFQs7) accessible from the 'Join club' button in the top bar, or email a Student Coordinator at linpack@vitbhopal.ac.in.";
  }
  if (q.includes("team") || q.includes("president") || q.includes("faculty") || q.includes("lead")) {
    return "LINPACK Club is led by President Amit Bankey, Vice President Aastha Patel, General Secretary Om Kumar Singh, and Joint Secretary Ishan Rai (guided by Faculty Coordinator Dr. Benevatho Jaison). Visit the Team page for full bios and contact details.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("address") || q.includes("where")) {
    return "You can reach a Student Coordinator or Club Member at linpack@vitbhopal.ac.in. We are based at VIT Bhopal University, Kotri Kalan, Bhopal, MP 466114. Follow us on Instagram (@linpack_club_vit_bhopal), GitHub (github.com/LinpackClub), and X (@linpack_club).";
  }
  return "LINPACK Club is the official MATLAB & Overleaf technical community at VIT Bhopal University (Est. 2023). Ask me about club details, past events, upcoming events, workshops, MATLAB, LaTeX, or how to join.";
}
