export const serviceCategories = [
  {
    id: "software",
    title: "Web & mobile engineering",
    description: "Websites, full-stack applications and mobile products.",
    slugs: ["web-development", "full-stack-development", "app-development"],
  },
  {
    id: "commerce",
    title: "CMS & ecommerce",
    description: "Custom WordPress, WooCommerce and Shopify experiences.",
    slugs: ["wordpress-development", "shopify-services"],
  },
  {
    id: "infrastructure",
    title: "Cloud & security",
    description: "Delivery infrastructure and authorized security assessments.",
    slugs: ["devops-services", "cybersecurity-services"],
  },
  {
    id: "automation",
    title: "AI, automation & data",
    description:
      "Connected workflows, AI agents, machine learning and reporting.",
    slugs: [
      "ai-automation",
      "ai-agent-development",
      "machine-learning",
      "data-analytics",
    ],
  },
  {
    id: "growth",
    title: "Digital growth",
    description:
      "Search visibility, campaigns and support for independent professionals.",
    slugs: ["digital-marketing", "client-hunting-freelancing"],
  },
];

export const technologyGroups = [
  {
    title: "Application engineering",
    tools: [
      { name: "React", icon: "react", use: "Interactive interfaces" },
      { name: "Next.js", icon: "nextdotjs", use: "Web apps and portals" },
      { name: "Node.js", icon: "nodedotjs", use: "APIs and backend services" },
    ],
  },
  {
    title: "Data & analytics",
    tools: [
      { name: "Python", icon: "python", use: "Data analysis and automation" },
      { name: "PostgreSQL", icon: "postgresql", use: "Relational databases" },
      { name: "MongoDB", icon: "mongodb", use: "Document databases" },
    ],
  },
  {
    title: "Cloud delivery",
    tools: [
      { name: "Docker", icon: "docker", use: "Containerized applications" },
      {
        name: "Kubernetes",
        icon: "kubernetes",
        use: "Container orchestration",
      },
      {
        name: "GitHub Actions",
        icon: "githubactions",
        use: "Build and deployment workflows",
      },
    ],
  },
  {
    title: "Content & commerce",
    tools: [
      {
        name: "WordPress",
        icon: "wordpress",
        use: "Editable websites and portals",
      },
      {
        name: "WooCommerce",
        icon: "woocommerce",
        use: "WordPress storefronts",
      },
      { name: "Shopify", icon: "shopify", use: "Commerce and custom themes" },
    ],
  },
] as const;
