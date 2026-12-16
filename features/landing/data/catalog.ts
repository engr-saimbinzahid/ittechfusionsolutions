import { cacheLife } from "next/cache";
import { site } from "./content";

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

export async function getCatalog<T>(name: string): Promise<T[]> {
  "use cache";
  cacheLife({ revalidate: 1800 });

  try {
    const response = await fetch(`${site}/api/${name}`);
    if (!response.ok) return [];
    const result = (await response.json()) as CatalogResponse<T>;
    return result.success && Array.isArray(result.data) ? result.data : [];
  } catch {
    return [];
  }
}
