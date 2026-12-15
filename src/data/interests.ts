import data from "./content/interests.json";

export type InterestLevel = "Hands-on practice" | "Academic exposure" | "Learning interest";

export interface TechnicalInterest {
  id: string;
  number: string;
  title: string;
  level: InterestLevel;
  summary: string;
  evidence: string;
}

export interface ExploringTopic {
  id: string;
  title: string;
  label: string;
  note: string;
}

export const technicalInterests: TechnicalInterest[] = data.technicalInterests as unknown as TechnicalInterest[];
export const currentlyExploring: ExploringTopic[] = data.currentlyExploring as unknown as ExploringTopic[];
