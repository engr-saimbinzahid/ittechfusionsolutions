"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/features/landing/data/content";
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  is_published: number;
  image?: string;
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
            {p.image ? (
              <Image
                className="journal-cover"
                src={p.image}
                alt=""
                width={420}
                height={260}
                sizes="(max-width: 700px) 90vw, 20vw"
              />
            ) : (
              <small>{p.category}</small>
            )}
            <div>
              {p.image && <small>{p.category}</small>}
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
