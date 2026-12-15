export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/** Edit labels or section links here. The header and footer read this list. */
export const navigation: NavItem[] = [
  { id: "cover", label: "Cover", href: "#cover" },
  { id: "about", label: "About", href: "#about" },
  { id: "interests", label: "Interests", href: "#interests" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "activities", label: "Activities", href: "#activities" },
  { id: "exploring", label: "Exploring", href: "#exploring" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const issue = {
  magazine: "Rekayasa",
  number: "01",
  kicker: "Internship edition",
  place: "Yogyakarta",
};
