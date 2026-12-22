import { withBasePath } from "@/lib/paths";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  problemStatement: string;
  contribution: string;
  technologies: string[];
  hardwareUsed?: string[];
  images?: ProjectImage[];
  githubUrl?: string;
  demoUrl?: string;
  category?: string;
  year?: string;
  status?: "Completed" | "In Progress" | "Prototype";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  status: string;
  details: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  tag: string;
  description: string;
  items: string[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  institution: string;
  theme?: string;
  participation: string;
  eventType: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialType: string;
  focus: string;
  /**
   * Place certificate PDFs or images under `public/assets/certificates/`
   * and provide the relative path here (e.g. "/assets/certificates/ansys-3d-conduction.pdf").
   */
  attachmentUrl: string | null;
  attachmentType: "pdf" | "image" | null;
}

export interface InvolvementItem {
  id: string;
  title: string;
  summary: string;
  tag: string;
}

export const PORTFOLIO_PROFILE = {
  name: "Vignesh D",
  displayName: "VIGNESH D",
  monogram: "VD",
  title: "Electronics and Communication Engineering Undergraduate",
  heroSubtitle: "Electronics & Communication Engineering Undergraduate",
  institution: "KPR Institute of Engineering and Technology",
  institutionShort: "KPRIET",
  course: "B.E. Electronics and Communication Engineering",
  academicPeriod: "2026–2030",
  academicStanding: "First-Year Undergraduate",
  location: "Coimbatore, Tamil Nadu, India",
  personalEmail: "dvignesh8a@gmail.com",
  collegeEmail: "26ec360@kpriet.ac.in",
  linkedinUrl: "https://www.linkedin.com/in/vignesh-d-543105430/",
  githubUrl: "https://github.com/26ec360-hub" as string | null,
  resumePdfPath: withBasePath("/assets/Vignesh_D_Resume.pdf"),
  resumeFileName: "Vignesh_D_Resume.pdf",
  heroIntro:
    "Exploring the intersection of electronics, hardware innovation and engineering simulation. Learning through experimentation, technical challenges and hands-on problem solving.",
} as const;

export const ABOUT_CONTENT = {
  headline: "Building a strong foundation in electronics, simulation, and analytical engineering.",
  paragraphs: [
    "I am a first-year Bachelor of Engineering student in Electronics and Communication Engineering (2026–2030) at KPR Institute of Engineering and Technology, Coimbatore. My academic focus centers on understanding core circuit principles, structured programming in C, and applying analytical reasoning to technical problems.",
    "Beyond classroom fundamentals, I am actively interested in hardware prototyping, smart mobility and transportation systems, and thermal simulation. Through introductory Ansys coursework in 3D conduction fundamentals and hands-on participation in a 24-hour hardware hackathon, I am developing practical experience by learning through experimentation and collaborative technical challenges.",
  ],
  highlights: [
    { label: "Current Program", value: "B.E. ECE (First Year)" },
    { label: "Academic Period", value: "2026–2030" },
    { label: "Institution", value: "KPRIET, Coimbatore" },
    { label: "Core Focus", value: "Electronics, Prototyping & Simulation" },
  ],
} as const;

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: "kpriet-ece",
    degree: "Bachelor of Engineering – Electronics and Communication Engineering",
    institution: "KPR Institute of Engineering and Technology",
    period: "2026–2030",
    location: "Coimbatore, Tamil Nadu, India",
    status: "In Progress · First Year",
    details: "Currently pursuing First Year Engineering.",
  },
  {
    id: "national-model",
    degree: "Previous Education – Senior Secondary Schooling",
    institution: "National Model Senior Secondary School",
    period: "2024–2026",
    location: "Coimbatore, Tamil Nadu, India",
    status: "Completed",
    details: "Completed senior secondary schooling prior to undergraduate engineering studies.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    category: "Programming",
    tag: "MOD_01 // CODE",
    description: "Structured procedural programming for problem solving and algorithmic logic.",
    items: ["C Programming"],
  },
  {
    id: "simulation",
    category: "Simulation",
    tag: "MOD_02 // CAE",
    description: "Foundational engineering analysis and conductive heat transfer modeling.",
    items: ["Ansys", "3D Conduction Fundamentals"],
  },
  {
    id: "core-strengths",
    category: "Core Strengths",
    tag: "MOD_03 // LOGIC",
    description: "Systematic breakdown of technical problems and engineering constraints.",
    items: ["Analytical Reasoning", "Problem Solving"],
  },
  {
    id: "areas-of-interest",
    category: "Areas of Interest",
    tag: "MOD_04 // FOCUS",
    description: "Technical domains actively explored during undergraduate study and events.",
    items: [
      "Electronics and Communication",
      "Hardware Prototyping",
      "Smart Mobility",
      "Thermal Simulation",
    ],
  },
];

/**
 * PROJECTS ARCHIVE
 * -----------------------------------------------------------------------------
 * Intentionally initialized as empty because no verified project records exist
 * in the supplied resume. To publish a project, append a `ProjectItem` object
 * to this array with verified details, hardware/software stack, images, and links.
 */
export const PROJECTS: ProjectItem[] = [];

export const PROJECT_SCHEMA_FIELDS = [
  { field: "title", label: "Project Title", detail: "Concise engineering title of the build or study" },
  { field: "description", label: "Description", detail: "Technical overview and system architecture" },
  { field: "problemStatement", label: "Problem Statement", detail: "Specific engineering challenge addressed" },
  { field: "contribution", label: "My Contribution", detail: "Individual responsibilities and implementation work" },
  { field: "technologies", label: "Technologies & Hardware", detail: "Microcontrollers, sensors, C firmware, or simulation tools" },
  { field: "images", label: "Project Images", detail: "Circuit diagrams, prototype photos, or simulation plots" },
  { field: "githubUrl", label: "GitHub Repository", detail: "Verified source code and schematics repository link" },
  { field: "demoUrl", label: "Demonstration Link", detail: "Recorded hardware test or live deployment URL" },
] as const;

export const HACKATHONS_AND_EVENTS: EventItem[] = [
  {
    id: "fusion-2026",
    title: "FUSION 2026 – 24-Hours Hardware Hackathon",
    date: "04–05 December 2026",
    institution: "KPR Institute of Engineering and Technology",
    theme: "Smart Mobility and Transport",
    participation: "Participated in the 24-hour hardware hackathon.",
    eventType: "Hardware Hackathon",
  },
  {
    id: "techraga-26",
    title: "TechRaga'26 – A Mega Inter Collegiate Fest",
    date: "23–24 September 2026",
    institution: "KPR College of Arts Science and Research",
    participation: "Represented KPRIET at the inter-collegiate festival.",
    eventType: "Inter-Collegiate Technical Fest",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ansys-3d-conduction",
    title: "3D Conduction – Course Completion",
    issuer: "Ansys",
    date: "24 November 2026",
    credentialType: "Course Completion",
    focus: "Fundamentals of three-dimensional thermal conduction simulation.",
    attachmentUrl: null,
    attachmentType: null,
  },
  {
    id: "hands-only-cpr",
    title: "Hands-Only CPR – Participation",
    issuer: "American Heart Association, AIIMS and Ganga Medical Centre & Hospitals Pvt Ltd.",
    date: "10 October 2026",
    credentialType: "Participation",
    focus: "Community emergency response and hands-only cardiopulmonary resuscitation awareness.",
    attachmentUrl: null,
    attachmentType: null,
  },
];

export const INVOLVEMENT_HIGHLIGHTS: InvolvementItem[] = [
  {
    id: "hardware-hackathons",
    title: "Participation in Technical Hackathons",
    summary:
      "Engaged in a 24-hour collaborative hardware hackathon environment (FUSION 2026) focused on practical engineering prototyping under time constraints.",
    tag: "Hands-On Engineering",
  },
  {
    id: "smart-mobility",
    title: "Exposure to Smart Mobility & Transportation Engineering",
    summary:
      "Explored real-world mobility and transport engineering themes during FUSION 2026, connecting hardware concepts to transportation challenges.",
    tag: "Domain Focus",
  },
  {
    id: "ansys-coursework",
    title: "Ansys Simulation Coursework",
    summary:
      "Completed foundational coursework on 3D Conduction through Ansys, building early familiarity with engineering thermal modeling workflows.",
    tag: "Engineering Simulation",
  },
  {
    id: "inter-collegiate",
    title: "Inter-Collegiate Technical Participation",
    summary:
      "Represented KPR Institute of Engineering and Technology at TechRaga'26 hosted by KPR College of Arts Science and Research.",
    tag: "Campus Representation",
  },
  {
    id: "community-cpr",
    title: "Community Life-Saving Awareness Training",
    summary:
      "Participated in Hands-Only CPR training conducted jointly with the American Heart Association, AIIMS, and Ganga Medical Centre & Hospitals Pvt Ltd.",
    tag: "Community Preparedness",
  },
];
