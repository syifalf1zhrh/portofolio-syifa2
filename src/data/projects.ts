export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectPresentation = "poster" | "comic" | "spread";

/**
 * One object = one project on the site.
 * Copy an object, edit the fields, save. No new React component is required.
 * Set active to false to hide a project without deleting it.
 * Leave githubUrl or liveUrl as "" when you do not have that link.
 */
export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  purpose: string;
  category: string;
  period: string;
  contribution: string[];
  technologies: string[];
  status: string;
  featured: boolean;
  active: boolean;
  presentation?: ProjectPresentation;
  coverImage: string;
  gallery: ProjectImage[];
  githubUrl?: string;
  liveUrl?: string;
  links?: ProjectLink[];
}

export const projects: ProjectItem[] = [
  {
    id: "smart-farm-cabai",
    title: "Smart Farm Cabai",
    slug: "smart-farm-cabai",
    shortDescription:
      "Academic team prototype for chili pest control: a physical chamber plus a Laravel monitoring dashboard.",
    fullDescription:
      "A cross-disciplinary academic prototype (Proyek Mandiri Lintas Disiplin, Sekolah Vokasi UGM) for observing chili pest control. The repository describes a Laravel web app with bed plots, pest observations, spray history, and device activity, talking to actuators over MQTT. A local MQTT simulator stands in for an ESP32 with two actuators, UV light and mist maker, and the project notes that the simulator does not prove the physical electrical setup. Docker Compose in the repository includes Nginx, MySQL, Eclipse Mosquitto, and the app service. This is a student prototype, not an enterprise farm platform, and I am not describing it as a public production system.",
    purpose:
      "Give the team a prototype chamber and a dashboard for actuator commands, pest notes, and spray records.",
    category: "IoT hardware",
    period: "2026",
    contribution: [
      "Main contribution: participated in assembling the physical IoT devices and hardware, including the isolation chamber, UV LED lamp, mist maker, and ESP32/relay setup.",
      "Additional contribution: limited QA support on the web dashboard. I was not the primary web developer and I did not design the whole IoT system or firmware.",
    ],
    technologies: [
      "ESP32 & relay hardware",
      "UV LED lamp",
      "Ultrasonic mist maker",
      "MQTT (Eclipse Mosquitto)",
      "Laravel",
      "MySQL",
      "Docker Compose",
      "Nginx",
    ],
    status: "Academic team prototype",
    featured: true,
    active: true,
    presentation: "poster",
    coverImage: "/images/projects/smart-farm/cover-placeholder.svg",
    gallery: [
      {
        src: "/images/projects/smart-farm/cover-placeholder.svg",
        alt: "Placeholder frame for the Smart Farm Cabai hardware",
        caption:
          "No still image was exported from the project video. Replace this file with a photograph when you have one.",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "lost-and-found",
    title: "Lost & Found — Perpustakaan Pusat UGM",
    slug: "lost-and-found",
    shortDescription:
      "Team web app for the UGM central library catalog of found items, with admin login and several flows still on a mock layer.",
    fullDescription:
      "The project README describes a lost-and-found service for Perpustakaan Pusat Universitas Gadjah Mada. The public home, catalog, and item detail read a limited set of public columns from Supabase. Admin login uses Supabase Auth and checks an admin role on the server. Report, track, and claim flows, and some other service data, are still a mock framework waiting for a Supabase adapter. Storage buckets named in the docs are item-images, report-images, and claim-evidence. I am not presenting this as a finished public service, and I did not build the whole application.",
    purpose:
      "A structured catalog and a path for reporting and claiming lost items at the university library.",
    category: "Web & database",
    period: "2026",
    contribution: [
      "Collaborated on the Supabase PostgreSQL setup: schema, Row-Level Security, and Storage bucket alignment.",
      "The interface, admin portal, and remaining mock flows were team work. My CV does not list me as the main application developer.",
    ],
    technologies: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Supabase PostgreSQL",
      "Supabase Auth",
      "Row-Level Security",
      "Supabase Storage",
    ],
    status: "Academic team project — catalog and admin login in progress; report, track, and claim still mocked",
    featured: true,
    active: true,
    presentation: "comic",
    coverImage: "/images/projects/lost-and-found/cover-placeholder.svg",
    gallery: [
      {
        src: "/images/projects/lost-and-found/cover-placeholder.svg",
        alt: "Placeholder frame for the Lost and Found application",
        caption: "Add a real screenshot in public/images/projects/lost-and-found/ and update the path here.",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "motionlight",
    title: "MotionLight Smart Lighting Dashboard",
    slug: "motionlight",
    shortDescription:
      "Classroom lighting monitor: an HTML dashboard, a Python Flask API, and InfluxDB queries for motion and lamp state.",
    fullDescription:
      "An academic IoT monitoring project for classroom motion and lamp on/off state. The dashboard page is titled MotionLight and draws charts with Chart.js. The Flask API queries an InfluxDB bucket for daily detection counts, busy hours, and related lamp activity. MQTT topics in the API refer to a classroom sensor and lamp state. The dashboard file also contains an offline mode in which the browser MQTT library is commented out, with a local history script beside it. I treat this as a local academic project, not a deployed building system.",
    purpose:
      "Watch motion events and lamp runtime in a classroom so the team can look at activity history.",
    category: "IoT & web",
    period: "Academic project",
    contribution: [
      "Built the monitoring dashboard with HTML, CSS, JavaScript, and Chart.js, including history viewing and CSV export.",
      "Configured InfluxDB queries through the Python Flask API and connected PIR motion and lamp-state logs over MQTT topics.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Chart.js", "Python", "Flask", "InfluxDB", "MQTT"],
    status: "Local academic project",
    featured: true,
    active: true,
    presentation: "spread",
    coverImage: "/images/projects/motionlight/cover-placeholder.svg",
    gallery: [
      {
        src: "/images/projects/motionlight/cover-placeholder.svg",
        alt: "Placeholder frame for the MotionLight dashboard",
        caption: "Replace with a screenshot of DashboardFix.html when you want a real preview.",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "networking-labs",
    title: "Computer & Wireless Networking Labs",
    slug: "networking-labs",
    shortDescription:
      "Weekly practicum work configuring MikroTik routers in WinBox, alongside Cisco Packet Tracer exercises.",
    fullDescription:
      "Two sets of university practicum folders cover static and dynamic routing, DHCP, bridging, firewall NAT, VLAN, wireless, failover, OSPF, RIP, and related labs. The images on this page are WinBox captures from that work: a wireless AP bridge interface and source-NAT masquerade rules. This is coursework practice, not a network I administer for an organization.",
    purpose:
      "Practice interface addressing, DHCP, VLAN, NAT, wireless bridging, and basic connectivity checks.",
    category: "Networking",
    period: "University practicum",
    contribution: [
      "Configured routing, DHCP, VLAN and inter-VLAN, firewall NAT, and wireless AP/station bridge settings on MikroTik through WinBox.",
      "Checked connectivity with ipconfig, ping, and tracert, and completed matching Cisco Packet Tracer exercises for CCNA 1 and 2.",
    ],
    technologies: [
      "MikroTik RouterOS",
      "WinBox",
      "Cisco Packet Tracer",
      "DHCP",
      "VLAN",
      "NAT",
      "Wireless bridge",
    ],
    status: "Completed academic coursework",
    featured: false,
    active: true,
    coverImage: "/images/projects/networking-labs/winbox-wireless-bridge.jpg",
    gallery: [
      {
        src: "/images/projects/networking-labs/winbox-wireless-bridge.jpg",
        alt: "WinBox wireless interface set as an AP bridge during a networking practicum",
        caption: "Practicum capture: WinBox wireless interface in AP bridge mode.",
      },
      {
        src: "/images/projects/networking-labs/winbox-firewall-nat.jpg",
        alt: "WinBox firewall NAT rules using srcnat masquerade",
        caption: "Practicum capture: WinBox firewall NAT masquerade rules.",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "cpu-prediction",
    title: "Server CPU Usage Prediction",
    slug: "cpu-usage-prediction",
    shortDescription:
      "Coursework notebook that forecasts CPU use from public NAB AWS CloudWatch metrics and simulates a simple threshold alert.",
    fullDescription:
      "The notebook is titled as a Hybrid Transformer-LSTM for server CPU prediction. It loads four public Numenta Anomaly Benchmark AWS CloudWatch series — CPU utilization, network in, disk write, and ELB request count — aligns them by row position, and trains a TensorFlow model. A later cell simulates WARNING and CRITICAL labels from predicted CPU thresholds (80 and 90). The files do not show a deployed monitoring system. My role, as written on my CV, is narrower than the notebook's full pipeline.",
    purpose:
      "Coursework practice in forecasting a server metric and labeling high predicted values.",
    category: "AI coursework",
    period: "Academic coursework",
    contribution: [
      "Helped fix and update configuration parameters in the Python and TensorFlow notebook.",
      "I am not the author of a production AI system, and this proof of concept is not running as an operations tool.",
    ],
    technologies: ["Python", "TensorFlow / Keras", "Pandas", "scikit-learn", "NAB AWS CloudWatch data"],
    status: "Academic coursework proof of concept",
    featured: false,
    active: true,
    coverImage: "/images/projects/cpu-prediction/cover-placeholder.svg",
    gallery: [
      {
        src: "/images/projects/cpu-prediction/cover-placeholder.svg",
        alt: "Placeholder chart frame for the CPU prediction notebook",
        caption: "Optional: export a chart from the notebook and replace this placeholder.",
      },
    ],
    githubUrl: "",
    liveUrl: "",
  },
];
