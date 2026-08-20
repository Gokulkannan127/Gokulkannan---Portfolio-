import { Project, SkillCategory, ExperienceItem, EducationItem, CertificationItem } from "@/types";

export const PERSONAL_INFO = {
  name: "GOKULKANNAN S",
  shortName: "Gokul",
  initials: "GK",
  primaryTitle: "Python Developer | Data Analysis Enthusiast",
  secondaryTitle: "Artificial Intelligence & Data Science Student",
  eyebrow: "PYTHON DEVELOPER • DATA ANALYSIS • AI & DS",
  heroHeading: "Turning Python, Data & Ideas Into Practical Solutions.",
  heroSubheading:
    "Final-year B.Tech Artificial Intelligence and Data Science student focused on Python development, data analysis, and building practical applications that solve real-world problems.",
  aboutText: [
    "I am a final-year B.Tech Artificial Intelligence and Data Science student with a strong foundation in Python development, data analysis, and frontend development.",
    "I enjoy working with Python, Pandas, Matplotlib, data visualization, and practical programming problems.",
    "I have built projects involving restaurant data analysis, password management, and AI-based resume analysis.",
    "I am currently focused on strengthening my Python and data analysis skills while building practical applications and preparing for an entry-level Python Developer or Data Analyst role.",
  ],
  location: "Komarapalayam, Namakkal, Tamil Nadu",
  email: "gokulkannansiva7@gmail.com",
  phone: "+91 9025769343",
  phoneDisplay: "+91 9025769343",
  github: "https://github.com/Gokulkannan127",
  linkedin: "https://www.linkedin.com/in/gokulkannan-s-82903a306",
  resumeUrl: "https://docs.google.com/document/d/1-bVFcnkF0DGwINtC1DSKGzEQ6eb2zjQV/edit?usp=drivesdk&ouid=117214372728514455186&rtpof=true&sd=true",
  resumePdfUrl: "https://docs.google.com/document/d/1-bVFcnkF0DGwINtC1DSKGzEQ6eb2zjQV/export?format=pdf",
  stats: [
    { label: "Projects Completed", value: "3+", detail: "Python & Data Focus" },
    { label: "Core Competency", value: "Python", detail: "Development & Scripting" },
    { label: "Academic Domain", value: "AI & DS", detail: "B.Tech Final Year" },
    { label: "Academic CGPA", value: "7.53", detail: "Anna University" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "restaurant-data-analysis",
    number: "01",
    title: "Restaurant Data Analysis",
    category: "Data Analysis",
    tech: ["Python", "Pandas", "Matplotlib", "NumPy"],
    description:
      "Exploratory analysis of 9,500+ restaurant records to uncover cuisine, pricing, rating, and delivery trends.",
    highlights: [
      "Performed exploratory data analysis on 9,500+ restaurant records.",
      "Analyzed city-wise ratings, price-range distribution, and online-delivery adoption.",
      "Identified restaurant chains, geographic clusters, and relationships between votes, ratings, and pricing.",
    ],
    problem:
      "Large-scale restaurant datasets contain multi-variable consumer data that requires structured exploratory data analysis to uncover patterns in pricing, customer satisfaction, and online ordering habits across various locations.",
    solution:
      "Engineered an exploratory data analysis pipeline using Python, Pandas, and NumPy to clean and aggregate 9,500+ records, subsequently plotting multi-variable distributions and city-level trends using Matplotlib.",
    keyFeatures: [
      "Exploratory Data Analysis across 9,500+ records",
      "City-wise ratings & price-tier distribution analysis",
      "Online delivery vs. dine-in rating correlation",
      "Geographic clustering & popular chain identification",
    ],
    whatILearned: [
      "Handling missing values and data anomalies with Pandas",
      "Performing multi-attribute statistical aggregation and grouping",
      "Creating clear visual plots with Matplotlib to communicate data insights",
    ],
    visualType: "restaurant-eda",
    projectUrl: "[PROJECT LINK NEEDED]",
    githubUrl: "[GITHUB LINK NEEDED]",
  },
  {
    id: "password-manager",
    number: "02",
    title: "Password Manager",
    category: "Python / Security",
    tech: ["Python", "JSON", "secrets module", "Cryptography"],
    description:
      "A Python-based password manager designed for secure credential handling and password generation.",
    highlights: [
      "Implemented add, retrieve, list, and delete functionality.",
      "Used encrypted JSON storage.",
      "Built a cryptographically secure password generator using Python's secrets module.",
    ],
    problem:
      "Safely managing passwords locally requires a dependable solution with cryptographic protection, robust file serialization, and high-entropy password generation.",
    solution:
      "Constructed a secure Python application that stores credentials in an encrypted JSON format, incorporating complete CRUD operations and cryptographic randomness via Python's built-in secrets module.",
    keyFeatures: [
      "Full credential CRUD operations (Add, Retrieve, List, Delete)",
      "Encrypted JSON file storage layer",
      "Cryptographically secure password generator using secrets module",
      "Defensive error handling for file I/O and user authentication",
    ],
    whatILearned: [
      "Working with structured JSON serialization in Python",
      "Applying standard cryptographic principles for data privacy",
      "Leveraging the secrets module for secure random token generation",
    ],
    visualType: "password-manager",
    projectUrl: "[PROJECT LINK NEEDED]",
    githubUrl: "[GITHUB LINK NEEDED]",
  },
  {
    id: "ai-resume-analysis-system",
    number: "03",
    title: "AI-Based Resume Analysis System",
    category: "AI / Web Application",
    tech: ["Python", "Flask", "HTML", "CSS", "JavaScript", "MySQL"],
    description:
      "A web-based resume analysis application that helps users identify skills and improve job-role alignment.",
    highlights: [
      "Extracts technical skills from uploaded PDF resumes.",
      "Implements resume scoring and missing-skill detection.",
      "Provides job-role recommendations and securely stores analysis results using MySQL.",
    ],
    problem:
      "Job applicants often need objective feedback on their resume content, specifically understanding how their technical skill set aligns with target job roles.",
    solution:
      "Developed an interactive web application with Flask and Python that parses uploaded PDF resumes, parses skill keywords, calculates a role-match score, detects missing technical competencies, and stores candidate evaluation history in MySQL.",
    keyFeatures: [
      "PDF resume parsing and technical skill keyword extraction",
      "Automated resume match scoring & missing-skill identification",
      "Job-role recommendation output based on identified skillset",
      "Secure storage of candidate analysis records in MySQL database",
    ],
    whatILearned: [
      "Integrating Python analytical logic with Flask web endpoints",
      "Handling document parsing and regular expression skill matching",
      "Designing relational database schemas in MySQL for persistent results",
    ],
    visualType: "resume-analyzer",
    projectUrl: "[PROJECT LINK NEEDED]",
    githubUrl: "[GITHUB LINK NEEDED]",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming",
    description: "Core programming languages for scripting and logic",
    iconName: "Code2",
    skills: ["Python"],
  },
  {
    title: "Data Analysis",
    description: "Data manipulation, statistics, and chart visualization",
    iconName: "BarChart3",
    skills: ["Pandas", "NumPy", "Matplotlib", "Data Analysis", "Data Visualization"],
  },
  {
    title: "Frontend",
    description: "User interface structure and styling fundamentals",
    iconName: "Layout",
    skills: ["HTML", "CSS"],
  },
  {
    title: "Core Concepts",
    description: "Foundational computer science and programming concepts",
    iconName: "Binary",
    skills: ["Data Structures", "JSON File Handling", "Problem Solving"],
  },
  {
    title: "Tools & IDEs",
    description: "Development environments and productivity software",
    iconName: "Wrench",
    skills: ["Microsoft Excel", "VS Code", "PyCharm"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Data Analysis using Python",
    organization: "Cognifyz Technologies",
    description: "Applied Python for data analysis tasks, translating raw data into structured, actionable insights.",
  },
  {
    role: "Python Programming",
    organization: "Upskill",
    description: "Strengthened core Python fundamentals through hands-on assignments and practical exercises.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Adithya Institute of Technology, Anna University",
    score: "7.53 CGPA",
    scoreType: "CGPA",
    isMain: true,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Government Boys Higher Secondary School, Komarapalayam, Namakkal",
    score: "72%",
    scoreType: "Percentage",
    isMain: false,
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Government High School, Vemankattuvalasu, Namakkal",
    score: "75%",
    scoreType: "Percentage",
    isMain: false,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Basics of Python",
    issuer: "Infosys",
    category: "Python",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Python Clean Coding",
    issuer: "Infosys",
    category: "Python",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Python Certification",
    issuer: "Upskill",
    category: "Python",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Data Analysis using Python",
    issuer: "Cognifyz Technologies",
    category: "Data Analysis",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Gen AI Powered Data Analytics",
    issuer: "Tata Forage",
    category: "AI & Emerging Tech",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity & IoT",
    urlPlaceholder: "Certificate link coming soon.",
  },
  {
    title: "Internet of Things",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity & IoT",
    urlPlaceholder: "Certificate link coming soon.",
  },
];

export const CURRENT_FOCUS = [
  "Improving Python development skills",
  "Strengthening data analysis capabilities",
  "Building practical applications",
  "Learning through hands-on projects",
  "Preparing for entry-level Python Developer / Data Analyst opportunities",
];
