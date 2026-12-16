import services from "@/features/content/data/services.json";
import courses from "@/features/content/data/courses.json";
import workshops from "@/features/content/data/workshops.json";
import packages from "@/features/content/data/packages.json";
import projects from "@/features/content/data/projects.json";
import careers from "@/features/content/data/careers.json";
import blogs from "@/features/content/data/blogs.json";
import diplomas from "@/features/content/data/diplomas.json";

export interface CatalogResponse<T> {
  success: boolean;
  data?: T[];
}

export interface Course {
  slug: string;
  title: string;
  category: string;
  short_description: string;
  full_description?: string | null;
  schedule?: string | null;
  difficulty?: string | null;
  instructor?: string | null;
  learning_outcomes?: string[];
  curriculum?: string[];
  prerequisites?: string[];
  duration: string | null;
  fee: string | null;
  image_url: string | null;
  is_published: number;
}

export interface Workshop {
  slug: string;
  title: string;
  category: string;
  short_description: string;
  full_description?: string | null;
  mode?: string | null;
  instructor?: string | null;
  workshop_status?: string | null;
  registration_status?: string | null;
  schedule_details?: string | null;
  outline_json?: string | null;
  objectives_json?: string | null;
  date_time: string | null;
  duration: string | null;
  fee: string | null;
  is_published: number;
}

export interface PackagePlan {
  slug: string;
  name: string;
  price_pkr: number;
  billing_period: string;
  tagline: string;
  features?: string[];
  is_starting_from?: number | boolean;
  is_published: number;
}

export interface ServiceRecord {
  slug: string;
  title: string;
  category: string;
  short_description: string;
  image_url: string | null;
  is_active: number;
  pricing_model: string | null;
  full_description?: string;
  features?: string[];
  deliverables?: string[];
}

export interface ProjectRecord {
  slug: string;
  title: string;
  category: string;
  short_description: string;
  image_url: string | null;
  is_featured: number;
}

export interface DiplomaRecord {
  slug: string;
  title: string;
  category: string;
  short_description: string;
  full_description: string;
  duration: string | null;
  fee: string | null;
  eligibility: string | null;
  schedule: string | null;
  instructor: string | null;
  learning_outcomes: string[];
  curriculum: string[];
  prerequisites: string[];
  is_published: number;
}

function parseStringList(value: string | undefined): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

const blogArtwork: Record<string, string> = {
  "why-cybersecurity-matters-2026": "/editorial/journal/cybersecurity.webp",
  "full-stack-development-roadmap-beginners":
    "/editorial/journal/full-stack.webp",
  "ai-automation-transforming-businesses":
    "/editorial/journal/automation.webp",
  "devops-best-practices-2026": "/editorial/journal/devops.webp",
  "ecommerce-growth-strategies-shopify-woocommerce":
    "/editorial/journal/commerce.webp",
};

const localCatalogs: Record<string, unknown[]> = {
  services: services.map((service) => ({ ...service, pricing_model: null })),
  courses: courses.map((course) => ({
    ...course,
    learning_outcomes: parseStringList(course.learning_outcomes_json),
    curriculum: parseStringList(course.curriculum_json),
    prerequisites: parseStringList(course.prerequisites_json),
  })),
  workshops: workshops.map((workshop) => ({
    ...workshop,
    outline_json: workshop.outline_json ?? workshop.outline,
    objectives_json: workshop.objectives_json ?? workshop.objectives,
  })),
  packages,
  projects: projects.map((project) => ({
    ...project,
    short_description: project.short_description ?? project.short_desc ?? "",
    image_url: null,
  })),
  careers: careers.map((career) => ({
    ...career,
    requirements_json: career.requirements_json ?? career.requirements,
    responsibilities_json:
      career.responsibilities_json ?? career.responsibilities,
  })),
  blogs: blogs.map((post) => ({
    ...post,
    image: blogArtwork[post.slug],
  })),
};

localCatalogs.diplomas = diplomas.map((diploma) => ({
  ...diploma,
  learning_outcomes: parseStringList(diploma.learning_outcomes_json),
  curriculum: parseStringList(diploma.curriculum_json),
  prerequisites: parseStringList(diploma.prerequisites_json),
}));

export async function getCatalog<T>(name: string): Promise<T[]> {
  const records = localCatalogs[name];
  return records ? (records as T[]) : [];
}

export async function getPublishedDiplomas(): Promise<DiplomaRecord[]> {
  return (localCatalogs.diplomas as DiplomaRecord[]).filter(
    (diploma) => diploma.is_published === 1,
  );
}
