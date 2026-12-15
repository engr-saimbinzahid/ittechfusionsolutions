import { site } from "@/features/landing/data/content";

const migratedPages: Record<string, string> = {
  "/index": "/",
  "/courses": "/academy#courses",
  "/workshops": "/academy#workshops",
  "/workshop-detail": "/academy#workshops",
  "/projects": "/portfolio",
  "/packages": "/services#pricing",
  "/team": "/about#team",
  "/blog-post": "/blog",
};

const publicPaths =
  /^\/(?:about|academy|affiliate-partner|blog|careers|contact|diplomas|portfolio|privacy-policy|quote|refund-policy|services|terms|verify-certificate)(?:\/|$)/;

export function localArticleHref(href: string): string | undefined {
  if (!/^(?:https?:)?\/\//i.test(href.trim())) return href;
  const origin = new URL(site);
  let url: URL;
  try {
    url = new URL(href, origin);
  } catch {
    return undefined;
  }
  if (
    url.hostname.replace(/^www\./i, "").replace(/\.$/, "") !== origin.hostname
  )
    return href;

  const path = url.pathname.replace(/\.html$/, "");
  const slug = url.searchParams.get("slug");
  if (slug && /^[a-z0-9-]+$/.test(slug)) {
    if (path === "/workshop-detail") return `/academy/workshops/${slug}`;
    if (path === "/blog-post") return `/blog/${slug}`;
  }
  if (Object.hasOwn(migratedPages, path)) {
    const migrated = migratedPages[path];
    if (path === "/courses" && /^#course-[a-z0-9-]+$/.test(url.hash))
      return `/academy${url.hash}`;
    if (path === "/workshops" && /^#[a-z0-9-]+$/.test(url.hash))
      return `/academy${url.hash}`;
    return migrated;
  }
  if (path === "/" || publicPaths.test(path))
    return `${path}${url.search}${url.hash}`;
  return undefined;
}
