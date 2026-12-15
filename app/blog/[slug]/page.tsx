import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import sanitize from "sanitize-html";
import {
  InteriorLayout,
  InteriorHero,
} from "@/features/landing/components/InteriorLayout";
import { site } from "@/features/landing/data/content";
import { getCatalog } from "@/features/landing/data/catalog";
import type { Post } from "@/features/journal/Journal";
import { localArticleHref } from "@/features/journal/article-links";
import { referencePosts } from "@/features/journal/reference-posts";

const covers: Record<string, string> = {
  "why-cybersecurity-matters-2026": "/editorial/journal/cybersecurity.webp",
  "full-stack-development-roadmap-beginners":
    "/editorial/journal/full-stack.webp",
  "ai-automation-transforming-businesses": "/editorial/journal/automation.webp",
  "devops-best-practices-2026": "/editorial/journal/devops.webp",
  "ecommerce-growth-strategies-shopify-woocommerce":
    "/editorial/journal/commerce.webp",
};
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  const posts = await getCatalog<Post>("blogs");
  const slugs = new Set([...referencePosts, ...posts].map(({ slug }) => slug));
  return [...slugs].map((slug) => ({ slug }));
}
async function article(
  slug: string,
): Promise<(Post & { content: string }) | null> {
  const localPost = referencePosts.find((post) => post.slug === slug);
  if (localPost) return localPost;

  const response = await fetch(
    site + "/api/blogs/post/" + encodeURIComponent(slug),
    { next: { revalidate: 1800 } },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Journal service unavailable");
  const { data } = await response.json();
  return data?.is_published === 1 ? data : null;
}
export async function generateMetadata({ params }: Props) {
  const p = await article((await params).slug);
  return {
    title: (p?.title || "Article") + " | IT TechFusion Solutions",
    description: p?.excerpt,
  };
}
export default function ArticlePage({ params }: Props) {
  return (
    <InteriorLayout>
      <Suspense
        fallback={
          <section className="interior-hero">
            <div className="container" role="status">
              Loading article…
            </div>
          </section>
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </InteriorLayout>
  );
}

async function ArticleContent({ params }: Props) {
  const p = await article((await params).slug);
  if (!p) notFound();
  const body = sanitize(p.content, {
    allowedTags: [
      "p",
      "h2",
      "h3",
      "h4",
      "strong",
      "b",
      "em",
      "i",
      "ul",
      "ol",
      "li",
      "blockquote",
      "code",
      "pre",
      "a",
      "br",
    ],
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["https", "http", "mailto"],
    transformTags: {
      a: (tagName, attributes) => {
        const href = attributes.href && localArticleHref(attributes.href);
        const attribs: Record<string, string> = href ? { href } : {};
        return { tagName, attribs };
      },
    },
  });
  return (
    <>
      <InteriorHero
        title={p.title}
        description={p.excerpt}
        image={p.image ?? covers[p.slug]}
      >
        <Link className="pill white" href="/blog">
          ← Journal
        </Link>
      </InteriorHero>
      <article className="container article-body">
        <p className="catalog-category">
          {p.category} · {p.author}
        </p>
        <div dangerouslySetInnerHTML={{ __html: body }} />
      </article>
    </>
  );
}
