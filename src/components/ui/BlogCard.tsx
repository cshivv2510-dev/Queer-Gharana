import Link from "next/link";
import type { BlogPost } from "@/lib/data/blogs";

type BlogCardProps = {
  post: BlogPost;
};

const categoryColors: Record<string, string> = {
  "Terminology & Guides": "bg-sky-100 text-sky-700",
  "History & Culture": "bg-amber-100 text-amber-700",
  "Personal Essays": "bg-violet-100 text-violet-700",
  "Mental Health": "bg-teal-100 text-teal-700",
  "Legal & Rights": "bg-orange-100 text-orange-700",
  Relationships: "bg-rose-100 text-rose-700",
  "Art & Creativity": "bg-fuchsia-100 text-fuchsia-700",
};

export default function BlogCard({ post }: BlogCardProps) {
  const colorClass =
    categoryColors[post.category] || "bg-gray-100 text-gray-600";

  return (
    <article className="group bg-white rounded-brand-lg border border-black/6 shadow-soft hover:shadow-soft-md hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Featured image placeholder */}
      <div className="aspect-[16/9] bg-gradient-to-br from-[#FDF8F9] to-[#DB5E81]/15 relative overflow-hidden flex-shrink-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `linear-gradient(135deg, #FDF8F9 0%, #DB5E81 80%)`,
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-bold text-4xl text-white/30 select-none">
            QG
          </span>
        </div>
        <Link
          href={`/blogs/${post.slug}`}
          className="absolute inset-0 z-10"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Category + reading time */}
        <div className="flex items-center justify-between gap-2">
          <Link href={`/blogs/category/${encodeURIComponent(post.category)}`}>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-display font-semibold ${colorClass}`}
            >
              {post.category}
            </span>
          </Link>
          <span className="text-xs text-black/40 font-body whitespace-nowrap">
            {post.readingTime} min read
          </span>
        </div>

        {/* Title */}
        <Link href={`/blogs/${post.slug}`}>
          <h3 className="font-display font-bold text-lg text-black group-hover:text-[#DB5E81] transition-colors duration-200 leading-snug line-clamp-2">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-sm text-black/60 font-body leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        {/* Author + date */}
        <div className="pt-2 flex items-center gap-2.5 border-t border-black/5">
          <div className="w-7 h-7 rounded-full bg-[#DB5E81]/20 flex items-center justify-center flex-shrink-0">
            <span className="text-[10px] font-display font-bold text-[#DB5E81]">
              {post.author.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-display font-semibold text-black/80 truncate">
              {post.author.name}{" "}
              <span className="text-black/40 font-body font-normal">
                · {post.author.pronouns}
              </span>
            </p>
            <p className="text-xs text-black/40 font-body">
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
