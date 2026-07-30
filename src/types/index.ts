// ============================================================
// DipanshiOS — Type Definitions
// ============================================================

export interface Project {
  id: string;
  title: string;
  role: string;
  teamSize?: number;
  myContribution?: string[];
  description: string;
  features: string[];
  techStack: string[];
  problemStatement: string;
  solution: string;
  architecture: string;
  challenges: string[];
  learnings: string[];
  futureScope?: string[];
  liveDemo: string;
  github?: string;
  screenshots: string[];
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface TimelineItem {
  title: string;
  description: string;
  date?: string;
  icon?: string;
}

export interface WorkExperience {
  role: string;
  company: string;
  location?: string;
  type: string;
  duration: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  technologies: string[];
}

export interface InternshipData {
  company: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  highlights: string[];
  technologies: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AssistantQA {
  keywords: string[];
  response: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
