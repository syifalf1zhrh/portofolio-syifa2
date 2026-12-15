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
  availability: string;
}

export const profile: ProfileData = {
  name: "Syifa Alfi Zahrah",
  monogram: "S.A.Z.",
  headline: "Preparing for a first internship in IT support and infrastructure.",
  introduction:
    "Applied bachelor's student in Internet Technology Engineering at Universitas Gadjah Mada. I am building practical habits in networking, troubleshooting, and hardware assembly, and I am curious about cloud computing and artificial intelligence.",
  academicBackground:
    "Bachelor of Applied Science (D4) in Internet Technology Engineering — Teknologi Rekayasa Internet, Universitas Gadjah Mada.",
  careerDirection: "IT Support / IT Infrastructure",
  interestStatement:
    "I want to learn how networks, systems, and support work in a real team — with cloud computing and AI as areas I am still studying, not fields I claim to have practiced professionally.",
  aboutParagraphs: [
    "I am a Bachelor of Applied Science (D4) student in Internet Technology Engineering (Teknologi Rekayasa Internet) at Universitas Gadjah Mada in Yogyakarta. The program combines networking, operating systems, programming, and databases with laboratory work.",
    "My practical exposure so far comes from coursework and academic team projects: Cisco Packet Tracer and MikroTik labs, assembling IoT hardware for a chili-farm prototype, configuring InfluxDB queries for a classroom lighting dashboard, and collaborating on a Supabase PostgreSQL setup for a library lost-and-found application.",
    "I do not have professional employment or an internship yet. I am looking for a first placement in IT support or IT infrastructure, where I can contribute careful troubleshooting, clear notes, and reliable teamwork while learning from people who already run real systems.",
  ],
  email: "syifaalfizahrah@mail.ugm.ac.id",
  phone: "+6282389986040",
  location: "Yogyakarta, Indonesia",
  linkedinUrl: "https://www.linkedin.com/in/syifaalfizahrah",
  linkedinLabel: "linkedin.com/in/syifaalfizahrah",
  githubUrl: "",
  githubLabel: "",
  cvPath: "/documents/cv.pdf",
  cvFileName: "cv.pdf",
  portraitImage: "/images/profile/portrait-placeholder.svg",
  portraitAlt: "Portrait placeholder for Syifa Alfi Zahrah. Replace this file when a photo is ready.",
  availability: "Open to a first IT internship",
};
