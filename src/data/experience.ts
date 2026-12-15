import data from "./content/experience.json";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  kind: "Community" | "Event" | "Competition";
  description: string;
  activities: string[];
  transferable: string[];
}

/**
 * Organizational and event roles from the CV.
 * These are not IT jobs. Keep that distinction when you edit the copy.
 */

export const experiences: ExperienceItem[] = data.experiences as unknown as ExperienceItem[];
