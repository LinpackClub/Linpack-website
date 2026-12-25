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
