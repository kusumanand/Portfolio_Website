import type { EcoKey, FlowStep, SkillGroup } from "@/types";

export const flow: FlowStep[] = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Redux Toolkit"],
  },
  { title: "Backend", items: ["Node.js", "Express.js", "Java", "Spring", "Hibernate"] },
  { title: "Database", items: ["SQL", "MySQL", "MongoDB"] },
  { title: "API", items: ["REST APIs", "AJAX"] },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "java",
    title: "Java development",
    items: ["Java", "OOP", "JDBC", "Maven", "MySQL", "Spring", "Hibernate", "REST APIs"],
    emphasis: true,
    eco: "java",
  },
  { id: "languages", title: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "C++"] },
  { id: "fundamentals", title: "Fundamentals", items: ["Data structures & algorithms", "OOP"] },
  {
    id: "ai",
    title: "AI / ML and data",
    items: ["Scikit-learn", "Content-based filtering", "Data analytics"],
    eco: "ai",
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "Maven", "VS Code", "Eclipse", "MySQL Workbench", "Figma"],
  },
];

/** Technologies that light up together when a focus area is selected. */
export const ecosystems: Record<EcoKey, string[]> = {
  java: ["Java", "OOP", "JDBC", "Maven", "MySQL", "SQL", "Spring", "Hibernate", "REST APIs", "Eclipse", "MySQL Workbench"],
  fullstack: [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap",
    "Redux Toolkit",
    "Node.js",
    "Express.js",
    "SQL",
    "MySQL",
    "MongoDB",
    "REST APIs",
    "AJAX",
    "Git",
    "GitHub",
  ],
  ai: ["Python", "Scikit-learn", "Content-based filtering", "Data analytics"],
};

export const ecoButtons: { key: EcoKey; label: string }[] = [
  { key: "java", label: "Java" },
  { key: "fullstack", label: "Full stack" },
  { key: "ai", label: "AI & data" },
];
