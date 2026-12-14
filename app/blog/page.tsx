import {
  InteriorLayout,
  InteriorHero,
} from "@/features/landing/components/InteriorLayout";
import { getCatalog } from "@/features/landing/data/catalog";
import { Journal, type Post } from "@/features/journal/Journal";
import { referencePosts } from "@/features/journal/reference-posts";

export const metadata = {
  title: "Engineering Journal | IT TechFusion Solutions",
};
export default async function BlogPage() {
  const posts = await getCatalog<Post>("blogs");
  return (
    <InteriorLayout>
      <InteriorHero
        title="Engineering journal."
        description="Notes on security, software and the technologies we teach."
        image="/editorial/heroes/journal.webp"
      />
      <Journal
        posts={[
          ...referencePosts.map(
            ({
              slug,
              title,
              excerpt,
              category,
              author,
              is_published,
              image,
            }) => ({
              slug,
              title,
              excerpt,
              category,
              author,
              is_published,
              image,
            }),
          ),
          ...posts
            .filter(
              (p) =>
                p.is_published === 1 &&
                !referencePosts.some(({ slug }) => slug === p.slug),
            )
            .map(
              ({ slug, title, excerpt, category, author, is_published }) => ({
                slug,
                title,
                excerpt,
                category,
                author,
                is_published,
              }),
            ),
        ]}
      />
    </InteriorLayout>
  );
}
