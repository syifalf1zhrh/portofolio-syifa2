import data from "./content/navigation.json";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/** Edit labels or section links here. The header and footer read this list. */

export const navigation: NavItem[] = data.navigation as unknown as NavItem[];
export const issue: { magazine: string; number: string; kicker: string; place: string } = data.issue as unknown as { magazine: string; number: string; kicker: string; place: string };
