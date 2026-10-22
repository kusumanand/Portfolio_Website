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
    technologies: ["Python", "Scikit-learn"],
    contribution: "Developed the recommender, including preprocessing and similarity analysis.",
    highlights: [
      "Content-based filtering",
      "Data preprocessing",
      "Similarity analysis to rank recommendations",
      "Built with Python and Scikit-learn",
    ],
    githubUrl: "https://github.com/kusumanand/Movie-Recommendation-System",
    featured: false,
    preview: [
      { label: "Input", value: "Movie data" },
      { label: "Pipeline", value: "Preprocessing" },
      { label: "Analysis", value: "Similarity (Scikit-learn)" },
      { label: "Output", value: "Recommendations" },
    ],
    caseStudy: {
      problem: "With a large catalogue of movies, viewers need help finding titles that match what they already like.",
      solution:
        "I used content-based filtering: describe each movie by its features, measure how similar movies are to each other, and recommend the closest matches.",
      architecture: "A Python data pipeline: preprocessing, feature representation, then similarity analysis with Scikit-learn.",
      work: "Cleaned and prepared the data, and implemented the similarity analysis that produces personalised recommendations.",
      outcome: "A working recommender that returns personalised movie suggestions from similarity scores.",
    },
  },
];
