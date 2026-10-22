import type { Project } from "@/types";

/**
 * Link policy: `githubUrl` and `liveUrl` are only filled with URLs verified
 * against github.com/kusumanand. A project without a known deployment has no
 * `liveUrl`, so no Live Demo button is rendered for it.
 */
export const projects: Project[] = [
  {
    id: "hostel-core",
    title: "HOSTEL-CORE",
    tag: "Featured · Web application",
    tagline: "A role-based hostel management dashboard built with Next.js and TypeScript.",
    description:
      "A front-end application with eight role-specific dashboards and more than a dozen hostel modules, including admissions, rooms and beds, fees, mess, visitors and complaints. What each user can open depends on their role.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    contribution: "Repository owner and author of the application.",
    highlights: [
      "Eight roles: Super Admin, Admin, HR, Warden, Accountant, Mess Manager, Parent, Student",
      "Per-role module access enforced by a route guard",
      "Dashboards with occupancy, fee and mess charts",
      "Records kept in the browser's local storage",
      "Deployed to Vercel",
    ],
    githubUrl: "https://github.com/kusumanand/hostelcorenew",
    liveUrl: "https://hostelcorenew.vercel.app",
    featured: true,
    preview: [
      { label: "Interface", value: "Next.js, React, TypeScript" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Access control", value: "Role-based route guard" },
      { label: "Hosting", value: "Vercel" },
    ],
  },
  {
    id: "library-os",
    title: "Library OS",
    tag: "Featured · Web application",
    tagline: "Autonomous multi-tenant library operating system with real-time circulation and cataloging.",
    description:
      "An enterprise-grade SaaS library management operating system empowering academic universities, public networks, and corporate archives. Features multi-tenant isolation, real-time circulation tracking, automated audit logs, and member management.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    contribution: "Designed and built the multi-tenant architecture, responsive UI, circulation system, and role-based workflows.",
    highlights: [
      "Multi-tenant architecture with tenant isolation and automated data backups",
      "5-tier RBAC system: Tenant Admin, Librarian, Assistant Librarian, Member, Guest",
      "Smart catalog with real-time circulation tracking and availability metrics",
      "One-click preloaded role demo authentication",
      "Deployed to Vercel with high-availability enterprise SLA",
    ],
    githubUrl: "https://github.com/kusumanand/ailibrary-os-frontend",
    liveUrl: "https://ailibrary-os-frontend.vercel.app/login",
    featured: true,
    preview: [
      { label: "Interface", value: "Next.js, React, TypeScript" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Architecture", value: "Multi-tenant SaaS" },
      { label: "Hosting", value: "Vercel" },
    ],
    caseStudy: {
      problem: "Academic institutions and libraries need an autonomous, centralized management operating system rather than siloed, legacy record trackers.",
      solution: "Built Library OS as an autonomous multi-tenant SaaS platform that streamlines book cataloging, circulation records, membership management, and fine tracking.",
      architecture: "Next.js enterprise application structured with multi-tenant isolation, JWT-based authentication, and responsive Tailwind UI.",
      work: "Implemented the multi-role dashboard, smart catalog, member checkout/return workflows, and one-click role demo authentication.",
      outcome: "A fully responsive, production-deployed enterprise SaaS platform operating live on Vercel.",
    },
  },
  {
    id: "medicare-hub",
    title: "Medicare Hub",
    tag: "Java application",
    tagline: "Patient registration and appointment management with a MySQL back end.",
    description:
      "A Java application that registers patients, books appointments and keeps medical records in a modular, maintainable structure.",
    technologies: ["Java", "Maven", "JDBC", "MySQL"],
    contribution: "Developed the application and implemented its CRUD operations and modular architecture.",
    highlights: [
      "Full CRUD for patient and appointment records",
      "Modular architecture for maintainable code",
      "JDBC data access to MySQL",
      "Maven build and dependency management",
    ],
    githubUrl: "https://github.com/kusumanand/Medicare-Hub-",
    featured: false,
    preview: [
      { label: "Feature", value: "Patient registration & appointments" },
      { label: "Application", value: "Java, Maven modules" },
      { label: "Data access", value: "JDBC" },
      { label: "Database", value: "MySQL" },
    ],
    spotlight: [
      {
        title: "Problem",
        text: "Clinics need a dependable way to register patients and manage appointments without losing records.",
      },
      { title: "Architecture", text: "A modular, Maven-managed Java project that reaches MySQL through JDBC." },
      {
        title: "Engineering",
        text: "CRUD operations for patient registration and appointments, organised into separate modules.",
      },
      {
        title: "Result",
        text: "A working application for patient registration and appointment handling, backed by persistent MySQL storage.",
      },
    ],
  },
  {
    id: "hotel-operations-hub",
    title: "Hotel Operations Hub",
    tag: "Java application",
    tagline: "Customer management for hotel operations, built on object-oriented Java and MySQL.",
    description: "A Java and JDBC application for managing hotel customers, with data stored securely in MySQL.",
    technologies: ["Java", "JDBC", "MySQL"],
    contribution: "Built the application, applied OOP principles and integrated MySQL for data management.",
    highlights: ["Object-oriented design", "JDBC integration with MySQL", "Customer data management"],
    githubUrl: "https://github.com/kusumanand/Hotel-Operations-Hub",
    featured: false,
    preview: [
      { label: "Feature", value: "Customer management" },
      { label: "Application", value: "Java, OOP classes" },
      { label: "Data access", value: "JDBC" },
      { label: "Database", value: "MySQL" },
    ],
    caseStudy: {
      problem: "Hotels need a reliable, central place to keep customer records instead of scattered notes.",
      solution: "I built a Java application that manages customer information and keeps it in a MySQL database.",
      architecture: "Object-oriented Java classes connected to MySQL through JDBC.",
      work: "Modelled the domain with OOP principles and integrated MySQL for secure data management.",
      outcome: "A working customer-management application with persistent database storage.",
    },
  },
  {
    id: "movie-recommendation-system",
    title: "Movie Recommendation System",
    tag: "AI & data · Python",
    tagline: "Personalised movie suggestions from content similarity.",
    description:
      "A content-based recommender that preprocesses movie data and ranks titles by similarity to give personalised recommendations.",
    technologies: ["Python", "Scikit-learn", "Streamlit"],
    contribution: "Developed the recommender, including preprocessing, similarity analysis and deployment.",
    highlights: [
      "Content-based filtering",
      "Data preprocessing",
      "Similarity analysis to rank recommendations",
      "Interactive UI built with Streamlit",
      "Deployed on Streamlit Cloud",
    ],
    githubUrl: "https://github.com/kusumanand/Movie-Recommendation-System",
    liveUrl: "https://movie-recommendation-system-5x2y5jcmqyl5pms9fjsfwv.streamlit.app/",
    featured: false,
    preview: [
      { label: "Input", value: "Movie data" },
      { label: "Pipeline", value: "Preprocessing" },
      { label: "Analysis", value: "Similarity (Scikit-learn)" },
      { label: "Deployment", value: "Streamlit Cloud" },
    ],
    caseStudy: {
      problem: "With a large catalogue of movies, viewers need help finding titles that match what they already like.",
      solution:
        "I used content-based filtering: describe each movie by its features, measure how similar movies are to each other, and recommend the closest matches.",
      architecture: "A Python data pipeline: preprocessing, feature representation, similarity analysis with Scikit-learn, and an interactive Streamlit UI.",
      work: "Cleaned and prepared the data, implemented the similarity analysis that produces personalised recommendations, and deployed the interactive web app.",
      outcome: "A working live recommender application that returns personalised movie suggestions from similarity scores.",
    },
  },
];
