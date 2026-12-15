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
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  note?: string;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "networking",
    category: "Networking",
    description: "Lab and simulation practice from Cisco Networking Academy and university practicums.",
    items: [
      { name: "Cisco Packet Tracer", context: "Academic experience", note: "CCNA 1 and 2" },
      { name: "MikroTik & WinBox", context: "Hands-on practice", note: "Computer and wireless networking labs" },
      { name: "Switching & routing", context: "Academic experience" },
      { name: "DHCP, VLAN & basic NAT", context: "Hands-on practice" },
      { name: "MQTT (Mosquitto)", context: "Academic experience", note: "Used in team IoT projects" },
    ],
  },
  {
    id: "operating-systems",
    category: "Operating Systems",
    description: "Desktop diagnostics and introductory Linux study. Not production server administration.",
    items: [
      {
        name: "Linux fundamentals",
        context: "Familiar with",
        note: "openEuler course and Ubuntu exposure",
      },
      {
        name: "Windows diagnostics",
        context: "Hands-on practice",
        note: "ipconfig, ping, tracert in labs",
      },
    ],
  },
  {
    id: "programming",
    category: "Programming & Scripting",
    description: "Languages used in coursework and academic projects.",
    items: [
      { name: "Python", context: "Academic experience" },
      { name: "C++", context: "Academic experience" },
      { name: "SQL (PostgreSQL / MySQL)", context: "Academic experience" },
      { name: "HTML, CSS & JavaScript", context: "Hands-on practice", note: "MotionLight dashboard" },
      { name: "InfluxDB (Flux) basics", context: "Academic experience" },
    ],
  },
  {
    id: "infrastructure",
    category: "Infrastructure & System Administration",
    description: "Early tools I have met in class or in a team repository. I am still learning how they are run in a workplace.",
    items: [
      { name: "Technical troubleshooting", context: "Hands-on practice" },
      { name: "IoT hardware assembly", context: "Hands-on practice" },
      { name: "Web QA basics", context: "Academic experience", note: "Limited support on Smart Farm" },
      { name: "Docker Compose basics", context: "Familiar with" },
      { name: "Nginx basics", context: "Familiar with" },
      { name: "Documentation", context: "Hands-on practice" },
    ],
  },
  {
    id: "tools",
    category: "Development Tools",
    description: "Tools listed on my CV and used around coursework.",
    items: [
      { name: "Flask", context: "Academic experience" },
      { name: "Git", context: "Familiar with" },
      { name: "XAMPP", context: "Familiar with" },
      { name: "Sublime Text", context: "Familiar with" },
      { name: "Microsoft Word & Excel", context: "Hands-on practice" },
      { name: "Canva & Figma", context: "Hands-on practice" },
    ],
  },
  {
    id: "learning",
    category: "Currently Learning",
    description: "Visible on purpose. These are interests, not advanced skills.",
    items: [
      { name: "Cloud computing", context: "Currently learning" },
      { name: "Artificial intelligence", context: "Currently learning" },
      { name: "Linux administration", context: "Currently learning" },
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2024",
    group: "Networking & OS",
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy (DTETI SV UGM)",
    year: "2025",
    group: "Networking & OS",
  },
  {
    title: "Digital Awareness",
    issuer: "Cisco Networking Academy (DTETI SV UGM)",
    year: "2025",
    group: "Networking & OS",
  },
  {
    title: "Cisco Packet Tracer Python 1",
    issuer: "Cisco Networking Academy",
    year: "Listed on CV",
    group: "Networking & OS",
  },
  {
    title: "HCIA-openEuler V2.0 Course",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Networking & OS",
  },
  {
    title: "HCIA-Cloud Computing V5.5 Course",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Cloud, Data & AI",
  },
  {
    title: "HCIA-Cloud Service V3.5 (Indonesian)",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Cloud, Data & AI",
  },
  {
    title: "HCIA-AI V4.0 & HCIA-Big Data V3.5 Courses",
    issuer: "Huawei ICT Academy",
    year: "2026",
    group: "Cloud, Data & AI",
  },
  {
    title: "Getting Started with Data, IBM Granite & AI Agents",
    issuer: "IBM SkillsBuild",
    year: "2026",
    group: "Cloud, Data & AI",
  },
  {
    title: "Young On Top Leadership Program",
    issuer: "Young On Top",
    year: "2024",
    group: "Leadership & Language",
  },
  {
    title: "KAI Ideation Challenge (participant)",
    issuer: "KAI & Marketeers",
    year: "2025",
    group: "Leadership & Language",
  },
  {
    title: "TOEFL Prediction Test — score 550",
    issuer: "Speaking Partner",
    year: "2024",
    group: "Leadership & Language",
  },
];

export const languages: LanguageItem[] = [
  {
    language: "Indonesian",
    proficiency: "Native",
    note: "UKBI score 692 — Sangat Unggul (valid until Jul 2027)",
  },
  {
    language: "English",
    proficiency: "Basic",
    note: "TOEFL prediction score 550 (2024)",
  },
];
