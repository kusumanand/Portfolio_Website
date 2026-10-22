import type { BuildArea, Profile } from "@/types";

export const profile: Profile = {
  name: "Kusum Anand",
  title: "Software Developer",
  roles: "Full Stack Developer • Java Developer",
  location: "Bhopal, Madhya Pradesh, India",
  email: "kusumanand231@gmail.com",
  phone: "+91 93026 65782",
  phoneHref: "tel:+919302665782",
  githubUrl: "https://github.com/kusumanand",
  githubLabel: "github.com/kusumanand",
  linkedinUrl: "https://linkedin.com/in/kusum-anand-544726250",
  linkedinLabel: "linkedin.com/in/kusum-anand-544726250",
  resumeUrl: "/assets/Kusum_Anand_Resume.pdf",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "professional", label: "Professional Development" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const glance: { label: string; value: string }[] = [
  { label: "Targeting", value: "Software Developer, Full Stack and Java Developer roles" },
  { label: "Stack", value: "Java, JDBC, MySQL, JavaScript, React, Next.js, Node.js, Python" },
  { label: "Experience", value: "3 internships, 2024 to 2026" },
  {
    label: "Projects",
    value: "HOSTEL-CORE, Medicare Hub, Hotel Operations Hub, Movie Recommendation System",
  },
  { label: "Education", value: "B.Tech AI & ML, 2026. CGPA 7.5" },
];

export const aboutFacts: { title: string; text: string }[] = [
  { title: "Java", text: "OOP, JDBC, Maven, Spring, Hibernate, MySQL" },
  { title: "Full stack", text: "HTML, CSS, JavaScript, React, Next.js, Node.js, Express" },
  { title: "Fundamentals", text: "Data structures and algorithms, REST APIs" },
  { title: "AI & data", text: "Python, Scikit-learn, data analytics" },
];

export const buildAreas: BuildArea[] = [
  {
    title: "Software development",
    text: "Database-backed business applications with a modular structure, such as clinic and hotel management systems.",
  },
  {
    title: "Full stack development",
    text: "Front end in React and Next.js, back end in Node.js and Express, data in MySQL or MongoDB, connected through REST APIs.",
  },
  {
    title: "Java development",
    text: "Java applications using OOP, JDBC, Maven and MySQL, with Spring and Hibernate in my toolkit.",
  },
  {
    title: "AI & data",
    text: "Content-based recommendation with Python and Scikit-learn, plus data analytics coursework.",
  },
];

export const education = {
  degree: "B.Tech in Artificial Intelligence & Machine Learning",
  institution: "Sagar Institute of Research and Technology (SIRT), RGPV University",
  years: "2022 – 2026",
  cgpa: "7.5",
};
