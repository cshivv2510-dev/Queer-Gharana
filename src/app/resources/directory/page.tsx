"use client";

import { useState, useMemo } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import SearchBar from "@/components/ui/SearchBar";
import ResourceListItem from "@/components/ui/ResourceListItem";
import { resources, resourceCategories } from "@/lib/data/resources";
import type { ResourceCategory } from "@/lib/data/resources";

type FilterCategory = ResourceCategory | "all";

export default function DirectoryPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const matchesCategory =
        activeCategory === "all" || r.category === activeCategory;
      const matchesSearch =
        search.trim() === "" ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const tabs: { id: FilterCategory; label: string; icon: string }[] = [
    { id: "all", label: "All Resources", icon: "🌐" },
    ...resourceCategories.map((c) => ({
      id: c.id as FilterCategory,
      label: c.label,
      icon: c.icon,
    })),
  ];

  return (
    <>
      <section className="bg-[#FDF8F9] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-black mb-4">
            Resource Directory
          </h1>
          <p className="text-lg text-black/65 font-body leading-relaxed max-w-2xl mb-8">
            Search across all our curated LGBTQ+ affirming resources — mental
            health, legal support, and safe spaces.
          </p>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by name, type, city…"
            className="max-w-lg"
          />
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter tabs */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter by category">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeCategory === tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-sm font-display font-semibold transition-all duration-200 ${
                  activeCategory === tab.id
                    ? "bg-[#DB5E81] text-white shadow-brand"
                    : "bg-[#FDF8F9] border border-black/10 text-black/70 hover:border-[#DB5E81]/30 hover:text-[#DB5E81]"
                }`}
              >
                <span aria-hidden="true">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="mb-6">
            <p className="text-sm text-black/45 font-body">
              {filtered.length === 0
                ? "No resources found"
                : `${filtered.length} resource${filtered.length !== 1 ? "s" : ""} found`}
            </p>
          </div>

          {/* Results */}
          <div className="flex flex-col gap-4" role="tabpanel">
            {filtered.length > 0 ? (
              filtered.map((resource) => (
                <ResourceListItem key={resource.id} resource={resource} />
              ))
            ) : (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="font-display font-bold text-lg text-black mb-2">
                  Nothing found
                </p>
                <p className="text-sm text-black/50 font-body">
                  Try a different search or category filter.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
