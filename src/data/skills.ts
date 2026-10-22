import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    category: "Programming Languages",
    badge: "Core Systems",
    description: "Object-oriented and system-level languages for algorithmic problem solving and backend development.",
    skills: ["Java (OOP)", "JavaScript (ES6+)", "TypeScript", "Python", "C++", "SQL"],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    badge: "Client Architecture",
    description: "Component architectures, state stores, and responsive interfaces built with modern web frameworks.",
    skills: ["React.js", "Next.js", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    category: "Backend Development",
    badge: "API & Services",
    description: "Server runtimes, modular application servers, database connectors, and REST endpoints.",
    skills: ["Node.js", "Express.js", "RESTful APIs", "JDBC", "Spring Framework", "Hibernate ORM"],
  },
  {
    id: "databases",
    category: "Databases & Storage",
    badge: "Persistence",
    description: "Relational database modeling, query design, document persistence, and ACID transaction integrity.",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Relational Schema Design", "Query Optimization"],
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    badge: "DevOps & Environment",
    description: "Version control systems, build automation pipelines, IDEs, and API testing suites.",
    skills: ["Git & GitHub", "Maven", "VS Code", "Eclipse IDE", "MySQL Workbench", "Postman", "Figma"],
  },
  {
    id: "ai-data",
    category: "AI / ML & Data Analytics",
    badge: "Academic Specialization",
    description: "Applied machine learning pipelines, recommendation systems, and exploratory data analytics.",
    skills: ["Python", "Scikit-learn", "Content-Based Filtering", "Data Preprocessing", "Data Analytics"],
  },
];
