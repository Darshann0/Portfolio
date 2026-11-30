export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  outcome: string;
  links: {
    source: string;
  };
  caseStudy: {
    problem: string;
    approach: string;
    result: string;
  };
};

export const skills = [
  {
    name: "Data Annotation & Structuring",
    level: "CloudFactory",
    note: "Processing and structuring datasets for AI and machine-learning workflows",
  },
  {
    name: "Quality Assurance",
    level: "CloudFactory",
    note: "Auditing data batches for edge cases, anomalies, and formatting errors",
  },
  {
    name: "IT Support",
    level: "Outsource Array",
    note: "Troubleshooting hardware, software, and connectivity issues",
  },
  {
    name: "Network Administration",
    level: "Zyxel VPN",
    note: "Configuring and remotely managing VPN connections for team access",
  },
  {
    name: "Python",
    level: "Intermediate",
    note: "Basic Python programming",
  },
  {
    name: "Excel & Data Entry",
    level: "Intermediate",
    note: "Data entry and spreadsheet skills",
  },
];

export const projects: Project[] = [
  {
    slug: "bhansa-click",
    title: "Bhansa Click",
    summary:
      "A full-stack recipe app that recognizes ingredients from photos and suggests recipes based on what users have.",
    stack: ["React", "Python", "Django", "YOLO"],
    outcome: "Ingredient recognition & recipe suggestions",
    links: {
      source: "https://github.com/Darshann0/Bhansa-Click",
    },
    caseStudy: {
      problem:
        "Finding useful recipes can be difficult when you only know which ingredients are available.",
      approach:
        "Built a React frontend and Django backend with YOLO-based ingredient recognition, recipe suggestions, pantry tracking, and user accounts.",
      result:
        "Combines image-based ingredient detection with recipe discovery and tools to manage pantry inventory.",
    },
  },
];

export const experience = [
  {
    role: "CloudFactory Worker",
    company: "CloudFactory",
    period: "Jun 2024 — Present",
    summary:
      "Process, structure, and annotate datasets for AI and machine-learning workflows. Perform QA audits to identify edge cases, anomalies, and formatting errors while meeting project guidelines and deadlines.",
  },
  {
    role: "Tech Supervisor",
    company: "Outsource Array",
    period: "Mar 2023 — Jun 2024",
    summary:
      "Supervised daily IT support, administered attendance software, managed remote Zyxel VPN connections, and provisioned and supported company smartphones and other devices.",
  },
];

export const education = [
  {
    qualification: "Bachelor's in Computer Science and Information Technology",
    institution: "Patan Multiple Campus · Tribhuvan University",
    period: "Apr 2022 — Apr 2026",
    detail: "BSc CSIT",
  },
  {
    qualification: "+2 in Science",
    institution: "Bajrabharai Higher Secondary School",
    period: "Jul 2018 — Mar 2020",
    detail: "2.87 CGPA",
  },
  {
    qualification: "Secondary Education Examination (SEE)",
    institution: "Bani Bilas Higher Secondary School",
    period: "Apr 2005 — Jun 2018",
    detail: "3.60 GPA",
  },
];
