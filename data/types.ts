export interface ChallengeSolution {
  title: string;
  challenge: string;
  solution: string;
}

export interface SubSectionDetail {
  title: string;
  description: string;
  imageUrl?: string;
}

export interface DetailSection {
  id: string;
  title: string;
  overview: string[];
  diagramUrl?: string;
  challenges: ChallengeSolution[];
  subSections?: SubSectionDetail[];
}

export interface ProjectDetails {
  videoUrl?: string;
  technicalAchievements: string[];
  technicalHighlights?: string[];
  sections: DetailSection[];
}

export interface Project {
  id: string;
  title: string;
  stack: string[];
  summary: string;
  highlights: string[];
  roadmap?: string;
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  details?: ProjectDetails;
}

export interface MentionedProject {
  id: string;
  title: string;
  stack: string[];
  description: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    subtitles: string[];
    focusText: string;
    focusTextEn?: string; // Optional custom texts or standard
    resumeUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    email: string;
  };
  projects: Project[];
  otherProjects: MentionedProject[];
  skills: SkillCategory[];
}
