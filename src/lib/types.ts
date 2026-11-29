export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: string;
  techStack: string[];
  features: string[];
  color: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  slug?: string;
  previewImage?: string;
  link?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TechCategory {
  label: string;
  items: TechItem[];
}

export interface TechItem {
  name: string;
  href: string;
}

export interface MegaMenuService {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}
