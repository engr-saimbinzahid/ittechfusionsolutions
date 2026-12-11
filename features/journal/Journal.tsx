"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/features/landing/data/content";
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  is_published: number;
}
export function Journal({ posts }: { posts: Post[] }) {
  const [category, select] = useState("All");
  const visible = posts.filter(
    (p) => category === "All" || p.category === category,
  );
  return (
    <section className="container studio-section">
      <div className="journal-filter" aria-label="Filter articles">
        {["All", ...new Set(posts.map((p) => p.category))].map((c) => (
          <button
            key={c}
            aria-pressed={c === category}
            onClick={() => select(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="journal-list">
        {visible.map((p) => (
          <article key={p.slug}>
            <small>{p.category}</small>
            <div>
              <h2>
                <Link href={"/blog/" + encodeURIComponent(p.slug)}>
                  {p.title}
                </Link>
              </h2>
              <p>{p.excerpt}</p>
              <span>{p.author}</span>
            </div>
            <span aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
      {!posts.length && (
        <p>
          Explore the latest articles in our{" "}
          <a href={site + "/blog"}>published journal</a>.
        </p>
      )}
    </section>
  );
}
