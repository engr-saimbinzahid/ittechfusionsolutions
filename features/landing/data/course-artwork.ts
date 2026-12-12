// Generated cover artwork is keyed to the course catalog, with a subject fallback for new courses.
const illustratedCourses = new Set([
  "cybersecurity-fundamentals",
  "penetration-testing",
  "red-teaming",
  "blue-teaming",
  "ceh-preparation",
  "cpent-preparation",
  "digital-forensics",
  "soc-analyst-level-1",
  "soc-analyst-level-2",
  "soc-analyst-level-3",
  "devops-basic-to-advanced",
  "premium-advanced-devops",
  "full-stack-development-basic",
  "full-stack-development-advanced",
  "app-development-course",
  "wordpress-designing",
  "wordpress-development-course",
  "wordpress-theme-development",
  "shopify-store-creation",
  "shopify-store-management",
  "shopify-theme-development",
  "shopify-plugin-app-development",
  "ebay-basic-to-advanced",
  "data-analytics-programs",
  "ai-automation-course",
  "ai-agents-course",
  "machine-learning-course",
  "ccna-cisco-networking-academy-prep",
  "ccna-3-200-301-prep",
  "version-1-1-networking",
]);

export function courseArtwork(slug: string, fallback: string) {
  return illustratedCourses.has(slug)
    ? `/editorial/academy/courses/${slug}.webp`
    : `/editorial/academy/${fallback}.webp`;
}
