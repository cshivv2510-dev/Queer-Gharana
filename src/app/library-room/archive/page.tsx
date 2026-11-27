import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import { archivedBooks } from "@/lib/data/books";

export const metadata: Metadata = {
  title: "Library Room Archive",
  description: "Every book The Library Room has read — our queer reading history.",
};

export default function LibraryArchivePage() {
  return (
    <>
      <section className="bg-[#FDF8F9] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-black text-black mb-4">The Archive</h1>
          <p className="text-lg text-black/65 font-body leading-relaxed max-w-2xl">
            Every book we&apos;ve read together. A record of our queer reading
            history — and a reading list if you&apos;re catching up.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={`${archivedBooks.length} books read`} heading="Past Picks" className="mb-10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {archivedBooks.map((book) => (
              <div
                key={book.id}
                className="animate-on-scroll group flex gap-5 p-5 bg-white rounded-brand-lg border border-black/6 shadow-soft hover:shadow-brand hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Cover */}
                <div className="w-20 aspect-[2/3] rounded-lg bg-gradient-to-br from-[#DB5E81] to-[#C24A6B] flex-shrink-0 flex items-center justify-center shadow-brand">
                  <span className="font-display font-bold text-white/80 text-[9px] text-center px-1.5 leading-tight">
                    {book.title.slice(0, 25)}
                  </span>
                </div>
                <div className="min-w-0 flex flex-col">
                  <p className="text-xs text-black/40 font-body mb-1">{book.month}</p>
                  <h3 className="font-display font-bold text-base text-black group-hover:text-[#DB5E81] transition-colors leading-snug mb-1">
                    {book.title}
                  </h3>
                  <p className="text-sm text-black/55 font-body">by {book.author}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {book.genre.slice(0, 2).map((g) => (
                      <span key={g} className="px-1.5 py-0.5 rounded bg-[#FDF8F9] text-[10px] text-black/45 font-body border border-black/6">{g}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
