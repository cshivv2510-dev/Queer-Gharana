import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BlogCard from "@/components/ui/BlogCard";
import { getPostBySlug, blogPosts } from "@/lib/data/blogs";

type Props = { params: Promise<{ "post-slug": string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "post-slug": slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ "post-slug": p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { "post-slug": slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#FDF8F9] border-b border-black/6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-body text-black/40">
            <Link href="/" className="hover:text-[#DB5E81] transition-colors">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/blogs" className="hover:text-[#DB5E81] transition-colors">Blogs</Link>
            <span aria-hidden="true">›</span>
            <span className="text-black/70 truncate">{post.title}</span>
          </nav>
        </div>
      </div>

      <article className="py-14 lg:py-20 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category + reading time */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Link
              href={`/blogs/category/${encodeURIComponent(post.category)}`}
              className="px-2.5 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold hover:bg-[#DB5E81]/20 transition-colors"
            >
              {post.category}
            </Link>
            <span className="text-xs text-black/40 font-body">{post.readingTime} min read</span>
            <span className="text-xs text-black/40 font-body">
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display font-black text-black mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-black/65 font-body leading-relaxed mb-8 border-l-4 border-[#DB5E81] pl-5">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-3 mb-10 pb-10 border-b border-black/8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#DB5E81] to-[#C24A6B] flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-white text-sm">
                {post.author.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div>
              <p className="font-display font-bold text-sm text-black">
                {post.author.name}{" "}
                <span className="text-black/40 font-body font-normal text-xs">· {post.author.pronouns}</span>
              </p>
              <p className="text-xs text-black/45 font-body">{post.author.bio}</p>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-5">
            {post.body.split("\n\n").map((para, i) => (
              <p key={i} className="text-base text-black/75 font-body leading-[1.8]">
                {para}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="mt-10 pt-8 border-t border-black/8">
            <p className="text-xs text-black/40 font-body mb-3">Tagged:</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-[#FDF8F9] border border-black/8 text-xs text-black/60 font-body">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-14 lg:py-20 bg-[#FDF8F9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-black mb-8">
              More in {post.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
