export const site = "https://ittechfusionsolutions.com";
export const email = "info@ittechfusionsolutions.com";
export const chiefExecutive = {
  name: "Mehwish Saleem",
  role: "CEO & Co-Founder",
  initials: "MS",
  description:
    "Leads IT TechFusion Solutions across software engineering, practical IT education, and cybersecurity.",
} as const;

// Company LinkedIn roster confirms the affiliation, and SignalHire lists the co-founder title.
export const coFounder = {
  name: "Sehrish Ansari",
  role: "Co-Founder",
  initials: "SA",
} as const;

export const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Academy", "/academy"],
  ["Diplomas", "/diplomas"],
  ["Portfolio", "/portfolio"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
] as const;

export const serviceTicker = [
  [
    "IT Academy",
    "Practical courses and technical workshops",
    "/academy",
    "Explore learning",
  ],
  [
    "Engineering",
    "Software, cybersecurity and cloud services",
    "/services",
    "View services",
  ],
  [
    "AI & automation",
    "Connected workflows for business teams",
    "/services",
    "Explore solutions",
  ],
] as const;

export const pathways = [
  {
    category: "Engineering services",
    title: "Build",
    focus: "Software & infrastructure",
    topics: "Web development · Cloud & DevOps · Cybersecurity",
    href: "/services",
    action: "Explore services",
  },
  {
    category: "Hands-on academy",
    title: "Learn",
    focus: "Project-based IT training",
    topics: "Technical courses · Practical labs · Instructor guidance",
    href: "#academy",
    action: "Explore training",
  },
  {
    category: "AI solutions",
    title: "Automate",
    focus: "Connected workflows",
    topics: "AI agents · Business integrations · Automation",
    href: "/quote",
    action: "Discuss a project",
  },
] as const;
export const services = [
  [
    "AI & automation",
    "Connect tools and simplify recurring business tasks with AI agents.",
  ],
  [
    "Cloud & DevOps",
    "Build deployment pipelines and manage cloud infrastructure.",
  ],
  [
    "Web development",
    "Create web applications and custom software for your business.",
  ],
  [
    "Cybersecurity",
    "Assess the security of applications, networks and cloud systems.",
  ],
  [
    "E-commerce",
    "Build online storefronts and integrate the tools that run them.",
  ],
  [
    "Data analytics",
    "Turn business data into dashboards and actionable reports.",
  ],
] as const;
export const stages = [
  ["Discovery", "Define the problem, requirements and project scope."],
  ["Architecture", "Agree on the design, security baseline and milestones."],
  ["Development", "Review working software through short engineering sprints."],
  [
    "QA & security",
    "Test functionality, compatibility, performance and security.",
  ],
  ["Deploy & care", "Launch, hand over the source and support the rollout."],
] as const;

export const offerings = [
  {
    label: "Development",
    title: "Custom software",
    description:
      "Web applications, storefronts and integrations designed around your business requirements.",
    image: "software",
    details: ["Web platforms", "E-commerce", "Integrations"],
    action: "Explore engineering services",
    url: "services",
  },
  {
    label: "AI solutions",
    title: "AI & workflow automation",
    description:
      "Connect business tools and reduce repetitive work with AI agents and automated workflows.",
    image: "automation",
    details: ["AI agents", "Workflow design", "Business tools"],
    action: "Discuss your workflow",
    url: "quote",
  },
  {
    label: "Infrastructure",
    title: "Cloud & DevOps",
    description:
      "Plan and manage cloud environments, automate deployments and maintain the systems behind your applications.",
    image: "cloud",
    details: ["Cloud systems", "Delivery pipelines", "Operations"],
    action: "Explore cloud services",
    url: "services",
  },
] as const;
