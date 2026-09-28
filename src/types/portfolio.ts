export interface NavigationItem {
  label: string;
  href: string;
  isTop: boolean;
}

export interface HeroData {
  name: string;
  title: string;
  greeting: string;
  resumePath: string;
  resumeDownloadName: string;
  email: string;
  emailSubject: string;
  emailBody: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
  };
  navigation: NavigationItem[];
}

export interface AboutData {
  title: string;
  description: string;
}

export interface ExperienceJob {
  company: string;
  location: string;
  timeline: string;
  role: string;
  responsibilities: string[];
}

export interface ExperienceData {
  title: string;
  jobs: ExperienceJob[];
}

export interface ProjectItem {
  name: string;
  company: string;
  description: string;
  skills?: string[];
}

export interface ProjectsData {
  title: string;
  list: ProjectItem[];
}

export interface SkillItem {
  logo: string;
  name: string;
}

export interface SkillsData {
  title: string;
  description: string;
  toolsDescription: string;
  list: SkillItem[];
}

export interface ContactData {
  title: string;
  formspreeId: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  experience: ExperienceData;
  projects: ProjectsData;
  skills: SkillsData;
  contact: ContactData;
}
