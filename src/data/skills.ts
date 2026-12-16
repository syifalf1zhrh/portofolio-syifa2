import data from "./content/skills.json";

export type SkillContext =
  | "Familiar with"
  | "Academic experience"
  | "Hands-on practice"
  | "Currently learning";

export interface SkillItem {
  name: string;
  context: SkillContext;
  note?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: SkillItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  group: string;
  image?: string;
  imageAlt?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  note?: string;
}

export const skillGroups: SkillGroup[] = data.skillGroups as unknown as SkillGroup[];
export const certifications: CertificationItem[] = data.certifications as unknown as CertificationItem[];
export const languages: LanguageItem[] = data.languages as unknown as LanguageItem[];
