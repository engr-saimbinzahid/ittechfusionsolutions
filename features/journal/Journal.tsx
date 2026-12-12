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
  const [filtered, setFiltered] = useState(false);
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
            onClick={() => {
              if (c !== category) {
                setFiltered(true);
                select(c);
              }
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div
        className={filtered ? "journal-list journal-filtered" : "journal-list"}
        key={category}
      >
        {visible.map((p, index) => (
          <article
            key={p.slug}
            style={
              filtered
                ? { animationDelay: `${Math.min(index, 5) * 45}ms` }
                : undefined
            }
          >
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
