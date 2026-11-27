import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import { currentBook } from "@/lib/data/books";

export const metadata: Metadata = {
  title: "Book of the Month",
  description: "This month's Library Room pick — read, discuss, connect.",
};

export default function BookOfTheMonthPage() {
  if (!currentBook) notFound();

  return (
    <>
      <section className="bg-[#FDF8F9] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-body text-black/40 mb-8">
            <Link href="/library-room" className="hover:text-[#DB5E81] transition-colors">The Library Room</Link>
            <span aria-hidden="true">›</span>
            <span className="text-black/70">Book of the Month</span>
          </nav>

          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Cover */}
            <div className="w-40 aspect-[2/3] rounded-brand-lg bg-gradient-to-br from-[#DB5E81] to-[#C24A6B] flex items-center justify-center shadow-brand-md flex-shrink-0">
              <span className="font-display font-black text-white/80 text-xs text-center px-3 leading-tight">
                {currentBook.title}
              </span>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold">
                  📚 Book of the Month — {currentBook.month}
                </span>
              </div>
              <h1 className="font-display font-black text-black mb-1 leading-tight">
                {currentBook.title}
              </h1>
              <p className="text-lg text-black/50 font-body mb-4">by {currentBook.author}</p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {currentBook.genre.map((g) => (
                  <span key={g} className="px-2 py-0.5 rounded bg-white border border-black/8 text-xs text-black/55 font-body">{g}</span>
                ))}
              </div>

              <p className="text-base text-black/70 font-body leading-relaxed mb-6">{currentBook.blurb}</p>

              {currentBook.discussionDate && (
                <p className="text-sm text-[#DB5E81] font-display font-semibold mb-6">
                  📅 Discussion:{" "}
                  {new Date(currentBook.discussionDate).toLocaleDateString("en-IN", {
                    weekday: "long", day: "numeric", month: "long",
                  })}
                  {" · Online (Google Meet)"}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                {currentBook.joinLink && (
                  <Button href={currentBook.joinLink} variant="primary" target="_blank">
                    RSVP for discussion →
                  </Button>
                )}
                {currentBook.goodreadsLink && (
                  <Button href={currentBook.goodreadsLink} variant="secondary" target="_blank">
                    View on Goodreads
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
