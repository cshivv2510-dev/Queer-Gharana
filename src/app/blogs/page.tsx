"use client";

import { useState, useMemo } from "react";
import BlogCard from "@/components/ui/BlogCard";
import { blogPosts, categories } from "@/lib/data/blogs";
import type { BlogCategory } from "@/lib/data/blogs";

type Filter = BlogCategory | "All";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return blogPosts;
    return blogPosts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-white mb-4">The Vault</h1>
          <p className="text-lg text-white/65 font-body leading-relaxed max-w-2xl">
            Essays, guides, history, and personal writing — queer stories that
            deserve to be told and read.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by category">
            {(["All", ...categories] as Filter[]).map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-brand text-sm font-display font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#DB5E81] text-white shadow-brand"
                    : "bg-[#FDF8F9] border border-black/10 text-black/70 hover:border-[#DB5E81]/30 hover:text-[#DB5E81]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-sm text-black/40 font-body mb-6">
            {filtered.length} post{filtered.length !== 1 ? "s" : ""}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="tabpanel">
            {filtered.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
