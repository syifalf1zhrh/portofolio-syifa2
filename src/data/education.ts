import data from "./content/education.json";

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  degreeDescription: string;
  localProgramName?: string;
  location: string;
  period: string;
  notes: string[];
}

export const educationList: EducationItem[] = data.educationList as unknown as EducationItem[];
