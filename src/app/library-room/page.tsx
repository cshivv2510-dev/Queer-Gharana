import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LibraryRoomBookshelf from "@/components/library-room/LibraryRoomBookshelf";
import { books, currentBook } from "@/lib/data/books";

export const metadata: Metadata = {
  title: "The Library Room",
  description: "Queer Gharana's flagship book club — reading stories that reflect us, together.",
};

export default function LibraryRoomPage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      {/* Hero — split black/pink */}
      <section className="border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-black p-6 sm:p-8 lg:p-20 flex flex-col justify-between min-h-[340px] lg:min-h-[420px] reveal">
            <span className="pill text-white/50 border-white/20 text-[10px] self-start">
              Sub-brand ✦ Queer Gharana
            </span>
            <div>
              <h1
                className="font-bold text-white leading-[0.9] tracking-[-0.04em] mb-6"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(2.5rem, 6vw, 6rem)" }}
              >
                The Library{" "}
                <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>Room.</span>
              </h1>
              <p className="text-white/55 text-base leading-relaxed max-w-sm">
                Monthly queer book club. Exploring stories that reflect us — one book at a time.
              </p>
            </div>
          </div>

          {/* Current book */}
          {currentBook && (
            <div className="bg-[#DB5E81] p-6 sm:p-8 lg:p-20 flex flex-col gap-6 justify-center reveal">
              <p className="text-white/60 text-xs font-bold tracking-widest uppercase"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                CURRENTLY READING — {currentBook.month}
              </p>
              <div className="flex gap-4 sm:gap-6 items-start">
                <div className="relative w-28 aspect-[2/3] bg-black/20 border-2 border-white/20 rounded-sm overflow-hidden flex-shrink-0 shadow-[6px_6px_0_rgba(0,0,0,0.2)]">
                  <Image
                    src={currentBook.cover}
                    alt={`${currentBook.title} by ${currentBook.author} cover`}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-bold text-2xl text-white mb-1 leading-snug"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    {currentBook.title}
                  </h2>
                  <p className="text-white/70 text-sm mb-3">by {currentBook.author}</p>
                  {currentBook.illustrator && (
                    <p className="text-white/70 text-xs mb-3">Illustrated by {currentBook.illustrator}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {currentBook.genre.map((g: string) => (
                      <span key={g} className="pill text-white border-white/30 text-[10px]">{g}</span>
                    ))}
                  </div>
                  <Link href="/library-room/book-of-the-month" className="btn-mag border-2 border-white text-white hover:bg-white hover:text-[#DB5E81] text-sm px-4 py-2 inline-flex items-center gap-2">
                    See the current read →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How to join */}
      <section className="py-12 lg:py-20 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black border border-black">
            {[
              { n: "01", title: "Join the Gharana", body: "Sign up via our join page to get the monthly reading group link.", href: "/join", cta: "Sign up →" },
              { n: "02", title: "Read the book", body: "Each month's pick announced in advance — grab it from your library, bookstore, or e-reader.", href: null, cta: null },
              { n: "03", title: "Show up", body: "Monthly online session (~2 hours). Discuss, question, connect. No prep required.", href: "/events", cta: "See sessions →" },
            ].map((s) => (
              <div key={s.n} className="reveal p-6 sm:p-8 lg:p-10">
                <p className="font-bold text-4xl text-[#DB5E81]/20 mb-4"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  {s.n}
                </p>
                <h3 className="font-bold text-xl text-black mb-3"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  {s.title}
                </h3>
                <p className="text-sm text-black/55 leading-relaxed mb-4">{s.body}</p>
                {s.href && (
                  <Link href={s.href} className="text-sm font-semibold text-[#DB5E81] hover:underline"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    {s.cta}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive reading collection */}
      <LibraryRoomBookshelf books={books} variant="main" />
    </div>
  );
}
