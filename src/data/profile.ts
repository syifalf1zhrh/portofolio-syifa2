import data from "./content/profile.json";

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  introduction: string;
  academicBackground: string;
  careerDirection: string;
  interestStatement: string;
  aboutParagraphs: string[];
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  linkedinLabel: string;
  /** Leave empty until you have a public GitHub profile. An empty value hides the link. */
  githubUrl: string;
  githubLabel: string;
  cvPath: string;
  cvFileName: string;
  portraitImage: string;
  portraitAlt: string;
  heroImage: string;
  heroImageAlt: string;
  heroCaption: string;
  availability: string;
}

export const profile: ProfileData = data.profile as unknown as ProfileData;
