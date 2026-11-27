import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/ui/BlogCard";
import { getPostsByCategory, categories } from "@/lib/data/blogs";
import type { BlogCategory } from "@/lib/data/blogs";

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const decoded = decodeURIComponent(category);
  return {
    title: `${decoded} — Blogs`,
    description: `Queer Gharana blog posts in the category: ${decoded}`,
  };
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ category: encodeURIComponent(cat) }));
}

export default async function BlogCategoryPage({ params }: Props) {
  const { category } = await params;
  const decoded = decodeURIComponent(category) as BlogCategory;
  const posts = getPostsByCategory(decoded);

  return (
    <>
      <section className="bg-[#FDF8F9] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-body text-black/40 mb-6">
            <Link href="/blogs" className="hover:text-[#DB5E81] transition-colors">Blogs</Link>
            <span aria-hidden="true">›</span>
            <span className="text-black/70">{decoded}</span>
          </nav>
          <h1 className="font-display font-black text-black mb-3">{decoded}</h1>
          <p className="text-black/55 font-body">{posts.length} post{posts.length !== 1 ? "s" : ""}</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">📝</p>
              <p className="font-display font-bold text-lg text-black mb-2">Coming soon</p>
              <p className="text-black/50 font-body">We&apos;re working on posts in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
