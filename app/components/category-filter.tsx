"use client";

import { useState } from "react";
import Link from "next/link";
import type { Category } from "@/lib/posts";
import { CATEGORY_LABELS } from "@/lib/posts";

type FilterablePost = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: Category;
};

export function CategoryFilter({ posts }: { posts: FilterablePost[] }) {
  const [active, setActive] = useState<Category | "all">("all");

  const filtered =
    active === "all"
      ? posts
      : posts.filter((p) => p.category === active);

  const categories = ([
    { key: "all", label: "전체" },
    { key: "product", label: CATEGORY_LABELS["product"] },
    { key: "retro", label: CATEGORY_LABELS["retro"] },
    { key: "review", label: CATEGORY_LABELS["review"] },
  ] as Array<{ key: Category | "all"; label: string }>).filter((c) => c.key === "all" || posts.some((p) => p.category === c.key)); // 글 없는 분야 탭은 숨긴다

  return (
    <>
      <div className="nav-tabs mb-6">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`tab ${active === cat.key ? "tab-active" : ""}`}
            onClick={() => setActive(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <ul className="space-y-4 md:space-y-5">
        {filtered.map((post, index) => (
          <li
            key={post.slug}
            className="post-card rise-in"
            style={{ animationDelay: `${index * 70 + 120}ms` }}
          >
            <div className="card-band" />
            <div className="p-6">
              <div className="flex items-center gap-2">
                <p className="text-xs tracking-wide text-[var(--muted)]">
                  {post.publishedAt}
                </p>
                <span className="text-xs font-medium text-[var(--accent)]">
                  {CATEGORY_LABELS[post.category]}
                </span>
              </div>
              <Link
                className="mt-2 block text-2xl font-bold leading-tight text-[#101828] transition-colors hover:text-[var(--accent)] md:text-3xl"
                href={`/blog/${post.slug}`}
              >
                {post.title}
              </Link>
              <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
                {post.summary}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
