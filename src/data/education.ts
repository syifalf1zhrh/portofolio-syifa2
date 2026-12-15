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

export const educationList: EducationItem[] = [
  {
    id: "ugm",
    institution: "Universitas Gadjah Mada",
    program: "Internet Technology Engineering",
    degreeDescription:
      "Bachelor of Applied Science (D4) — an applied bachelor's qualification, Sarjana Terapan.",
    localProgramName: "Teknologi Rekayasa Internet",
    location: "Yogyakarta, Indonesia",
    period: "Aug 2024 – Present",
    notes: [
      "Relevant coursework: Computer Networks, Computer Networking Practicum, Wireless Networking Practicum with MikroTik and WinBox, Operating Systems, Python Programming, and Database Systems.",
    ],
  },
  {
    id: "sman1-sumbar",
    institution: "SMAN 1 Sumatra Barat",
    program: "Science major (MIPA)",
    degreeDescription: "Senior high school.",
    location: "West Sumatra, Indonesia",
    period: "Jul 2021 – May 2024",
    notes: ["Final academic score: 90.4."],
  },
];
