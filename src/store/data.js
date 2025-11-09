export const courses = [
  {
    slug: "pharmaceutical-science",
    title: "Pharmaceutical Science",
    school: "RP",
    cover: "https://images.unsplash.com/photo-1585432959449-b1f9f8382c01?q=80&w=1200&auto=format&fit=crop",
    snippet: "Learn lab skills, pharmacology basics and quality assurance.",
    long: "Pharmaceutical Science blends chemistry, biology and lab practice to prepare you for pharmaceutical production and research.",
    tags: ["Science", "Chemistry", "Health"],
    attributes: ["Hands-on", "Team projects"],
    goals: ["Employability", "Further study"],
    offeredAt: ["RP School of Applied Science", "NP School of Health Sciences"],
    learn: ["Pharmacology fundamentals", "Quality assurance & control", "Analytical lab techniques"],
    experiential: [
      { title: "Industry Attachment", desc: "12–16 week placement at pharma manufacturers or labs." },
      { title: "Capstone Project", desc: "Team-based formulation or QA project with an industry mentor." },
    ],
  },
  {
    slug: "interaction-design",
    title: "Interaction Design",
    school: "NP",
    cover: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
    snippet: "Human-centred product design, prototyping, UI/UX process.",
    long: "Interaction Design focuses on human-centred methods, rapid prototyping and visual communication for digital products.",
    tags: ["Design", "Computing"],
    attributes: ["Team projects"],
    goals: ["Portfolio", "Employability"],
    offeredAt: ["NP School of Design & Media", "SP Media, Arts & Design"],
    learn: ["UX research", "Prototyping", "Design systems"],
    experiential: [
      { title: "Client Projects", desc: "Real briefs from industry partners." },
      { title: "Design Showcase", desc: "Exhibit your portfolio to recruiters." },
    ],
  },
  {
    slug: "information-security",
    title: "Information Security",
    school: "SP",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    snippet: "Networks, systems hardening, SOC workflows and red-blue basics.",
    long: "Learn to secure systems and networks, detect threats and respond to incidents using modern SOC practices.",
    tags: ["Computing", "Security"],
    attributes: ["Hands-on", "Theoretical"],
    goals: ["Employability"],
    offeredAt: ["SP School of Computing", "NP School of InfoComm"],
    learn: ["Linux & networks", "Threat detection", "Cloud security basics"],
    experiential: [
      { title: "CTFs & Hackathons", desc: "Compete to apply offensive/defensive skills." },
      { title: "Internships", desc: "Work with SOC teams and security vendors." },
    ],
  },
];

export const mentors = [
  {
    id: "m1",
    name: "Callie Bailie",
    role: "Year 3 Pharmaceutical Science Student",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop",
    email: "callie@example.com",
    phone: "+65 8888 1111",
    school: "RP",
    speciality: "Chemistry & Analysis",
    availability: "Weeknights or Sat afternoon",
    courses: ["pharmaceutical-science"],
  },
  {
    id: "m2",
    name: "Pamela Pamela",
    role: "Year 3 Pharmaceutical Science Student",
    photo: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=800&auto=format&fit=crop",
    email: "pamela@example.com",
    phone: "+65 8888 2222",
    school: "RP",
    speciality: "Laboratory QA",
    availability: "Sun mornings; weekdays after 7pm",
    courses: ["pharmaceutical-science"],
  },
];

export const reviews = {
  "pharmaceutical-science": [
    { rating: 5, title: "Great labs!", body: "Hands-on practice every week prepared me for internship.", author: "J. Tan" },
    { rating: 4, title: "Challenging but rewarding", body: "Quality control modules were tough but useful.", author: "A. Lim" },
  ]
};
