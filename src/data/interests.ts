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

export const technicalInterests: TechnicalInterest[] = [
  {
    id: "it-support",
    number: "01",
    title: "IT Support & Troubleshooting",
    level: "Hands-on practice",
    summary:
      "Checking connectivity, assembling prototype hardware, and writing down what happened so the next person can follow it.",
    evidence:
      "Practicum diagnostics with ping, tracert, and ipconfig; Smart Farm hardware assembly; limited QA on that project's web dashboard.",
  },
  {
    id: "networking",
    number: "02",
    title: "Networking & Infrastructure",
    level: "Hands-on practice",
    summary:
      "Routing, switching, DHCP, VLAN, NAT, and wireless bridging in university labs and simulations.",
    evidence:
      "Cisco Packet Tracer (CCNA 1 and 2) and weekly Computer and Wireless Networking practicums with MikroTik and WinBox.",
  },
  {
    id: "linux",
    number: "03",
    title: "Linux & System Administration",
    level: "Academic exposure",
    summary:
      "Foundational command-line and operating-system study, plus early exposure to containers in a team project.",
    evidence:
      "Operating Systems coursework, the Huawei HCIA-openEuler course, and Docker Compose files present in the Smart Farm project.",
  },
  {
    id: "cloud",
    number: "04",
    title: "Cloud Computing",
    level: "Learning interest",
    summary:
      "I am studying cloud service ideas and have touched a managed database in one academic team project. This is not professional cloud engineering.",
    evidence:
      "Huawei HCIA-Cloud Computing and HCIA-Cloud Service courses, and collaboration on Supabase PostgreSQL, Row-Level Security, and Storage for Lost & Found.",
  },
  {
    id: "ai",
    number: "05",
    title: "Artificial Intelligence",
    level: "Learning interest",
    summary:
      "Coursework and short academy tracks. I have not built or operated an AI system professionally.",
    evidence:
      "Huawei HCIA-AI, IBM SkillsBuild sessions on data, Granite, and AI agents, and help updating configuration in an academic CPU-usage notebook.",
  },
];

export const currentlyExploring: ExploringTopic[] = [
  {
    id: "cloud",
    title: "Cloud Computing",
    label: "Learning interest",
    note: "Service models, virtualization ideas, and how a managed database differs from a lab install. Still early.",
  },
  {
    id: "ai",
    title: "AI Fundamentals",
    label: "Learning interest",
    note: "Basic model workflow and what a forecast notebook is doing, without treating that as job experience.",
  },
  {
    id: "infra",
    title: "IT Infrastructure",
    label: "Learning interest",
    note: "How addressing, routing, and simple services fit together beyond a single practicum topology.",
  },
  {
    id: "linux",
    title: "Linux Administration",
    label: "Learning interest",
    note: "Shell basics, permissions, and reading what a service is doing on Ubuntu and openEuler.",
  },
  {
    id: "support",
    title: "Technical Troubleshooting",
    label: "Learning interest",
    note: "A calmer order of checks: what changed, what the symptom is, and what the next test should be.",
  },
];
