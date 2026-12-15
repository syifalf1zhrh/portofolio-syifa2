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
export const experiences: ExperienceItem[] = [
  {
    id: "pyladies-jogja",
    role: "Design & Publication",
    organization: "PyLadies Jogja",
    location: "Yogyakarta",
    period: "Feb 2026 – Present",
    kind: "Community",
    description:
      "Manage event documentation and visual publications for a local women-in-technology community, supporting workshops and sharing sessions.",
    activities: ["Event documentation", "Visual publications for workshops"],
    transferable: ["Documentation", "Collaboration", "Visual communication"],
  },
  {
    id: "oyw-icceesd-2026",
    role: "Note Taker",
    organization: "4th One Young World ASEAN Leadership Forum & ICCEESD 2026 (DPkM UGM)",
    location: "Yogyakarta",
    period: "Oct 2026",
    kind: "Event",
    description:
      "Documented AI and Digital Economy panel discussions, structuring speaker perspectives and key takeaways into clear records.",
    activities: ["Real-time notes", "Structured records of panel discussions"],
    transferable: ["Documentation", "Listening", "Clear writing"],
  },
  {
    id: "usf-12",
    role: "Liaison Officer",
    organization: "Urban Social Forum (USF 12)",
    location: "Yogyakarta",
    period: "Aug 2026",
    kind: "Event",
    description:
      "Served as point of contact coordinating four collaborators — panels, booths, and performers — from preparation through the live event.",
    activities: ["Point of contact for four collaborators", "Coordination before and during the event"],
    transferable: ["Coordination", "Communication", "Responsibility"],
  },
  {
    id: "verta-asia",
    role: "Ticketing Staff",
    organization: "Verta Asia (Semesta Berpesta)",
    location: "Yogyakarta",
    period: "May 2026",
    kind: "Event",
    description:
      "Validated attendee tickets, answered questions on site, and coordinated with entrance teams when access issues came up.",
    activities: ["Ticket validation", "On-site information", "Entrance-team coordination"],
    transferable: ["Teamwork", "Calm communication", "Following a process"],
  },
  {
    id: "iysa-2025",
    role: "Liaison Officer",
    organization: "Indonesian Young Scientist Association (IYSA) — NASPO & I2ASPO",
    location: "Yogyakarta",
    period: "Dec 2025",
    kind: "Competition",
    description:
      "Coordinated communication between organizers, lecturers, and international participants while supporting real-time logistics needs.",
    activities: ["Liaison between organizers, lecturers, and participants", "On-site logistics support"],
    transferable: ["Coordination", "Responsibility", "Time management"],
  },
];
