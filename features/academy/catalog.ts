import { courseArtwork } from "@/features/landing/data/course-artwork";
import {
  getCatalog,
  type Course,
  type Workshop,
} from "@/features/landing/data/catalog";

export type TrainingKind = "course" | "workshop";

const artworkByCategory: Record<string, string> = {
  "AI & Emerging Tech": "ai",
  Cybersecurity: "cybersecurity",
  "Data Analytics": "analytics",
  DevOps: "devops",
  Development: "development",
  "Networking / Cisco": "networking",
  Shopify: "shopify",
  eBay: "marketplaces",
};

export async function publishedCourses() {
  return (await getCatalog<Course>("courses")).filter(
    ({ is_published }) => is_published === 1,
  );
}

export async function publishedWorkshops() {
  return (await getCatalog<Workshop>("workshops")).filter(
    ({ is_published }) => is_published === 1,
  );
}

export function trainingHref(kind: TrainingKind, slug: string) {
  return `/academy/${kind}s/${encodeURIComponent(slug)}`;
}

export function trainingArtwork(category: string, slug: string) {
  return courseArtwork(slug, artworkByCategory[category] ?? "development");
}

export function isClosedWorkshop(workshop: Workshop) {
  return (
    workshop.registration_status?.toLowerCase() === "closed" ||
    workshop.workshop_status?.toLowerCase() === "completed" ||
    /completed/i.test(workshop.date_time ?? "")
  );
}
