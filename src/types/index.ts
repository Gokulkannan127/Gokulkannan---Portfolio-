export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  highlights: string[];
  problem: string;
  solution: string;
  keyFeatures: string[];
  whatILearned: string[];
  visualType: "restaurant-eda" | "password-manager" | "resume-analyzer";
  projectUrl: string;
  githubUrl: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  score: string;
  scoreType: "CGPA" | "Percentage";
  isMain?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: "Python" | "Data Analysis" | "AI & Emerging Tech" | "Cybersecurity & IoT";
  urlPlaceholder: string;
}
