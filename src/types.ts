export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'ai' | 'web' | 'mobile';
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
  badge?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  icon: string;
  type: string;
}

export interface SkillItem {
  name: string;
  level: number; // percentage (e.g. 70)
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
