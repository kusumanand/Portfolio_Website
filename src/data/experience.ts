import type { Role } from "@/types";

export const experience: Role[] = [
  {
    id: "infyntrek",
    position: "Java Development Intern",
    company: "Infyntrek Systèmes",
    period: "Mar 2026 – May 2026",
    dateTime: "2026-03",
    current: true,
    points: [
      "Contributed to the development and enhancement of Java-based applications.",
      "Worked with object-oriented design, SQL and back-end technologies.",
    ],
    technologies: ["Java", "OOP", "SQL"],
    certificateId: "infyntrek-internship",
  },
  {
    id: "internpe",
    position: "Java Programming Intern",
    company: "InternPe",
    period: "Oct 2024 – Nov 2024",
    dateTime: "2024-10",
    points: [
      "Built Java mini-projects, strengthening OOP, JDBC and problem-solving skills.",
      "Took part in code reviews and wrote clean, maintainable Java code.",
    ],
    technologies: ["Java", "JDBC", "OOP"],
    certificateId: "internpe-java",
  },
  {
    id: "octanet",
    position: "Web Development Intern",
    company: "OctaNet Services Pvt. Ltd.",
    period: "May 2024 – Aug 2024",
    dateTime: "2024-05",
    points: [
      "Developed responsive web applications with HTML, CSS, JavaScript and Bootstrap.",
      "Built a landing page and a to-do list application, and improved UI responsiveness across screen sizes.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    certificateId: "octanet-web-dev",
  },
];
