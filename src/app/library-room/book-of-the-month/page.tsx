import type { Metadata } from "next";
import Image from "next/image";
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
    <section className="relative overflow-hidden border-b border-[#DB5E81]/15 bg-[#FDF4F7] py-10 sm:py-14 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-4 h-72 w-72 rounded-full bg-[#DB5E81]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-7rem] bottom-[-9rem] h-80 w-80 rounded-full bg-[#C7B6E8]/20 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-body text-black/40 mb-7 sm:mb-10">
          <Link href="/library-room" className="hover:text-[#DB5E81] transition-colors">
            The Library Room
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-black/70">Current Read</span>
        </nav>

        <article className="overflow-hidden rounded-brand-lg border border-[#DB5E81]/20 bg-white/95 shadow-[0_18px_55px_rgba(219,94,129,0.12)]">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(280px,40%)_1fr]">
            <div className="relative flex min-h-[390px] sm:min-h-[500px] md:min-h-[680px] items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-black/10 bg-[radial-gradient(circle_at_50%_40%,rgba(219,94,129,0.19),transparent_48%),linear-gradient(145deg,#FFF_0%,#F7EAF0_58%,#F1EDF8_100%)] p-8 sm:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_20%,#DB5E81_0,transparent_1.5px)] [background-size:18px_18px]"
              />
              <div className="relative w-52 sm:w-60 md:w-[78%] max-w-72 aspect-[2/3] overflow-hidden rounded-brand shadow-[12px_16px_36px_rgba(73,43,53,0.28)] ring-1 ring-black/10">
                <Image
                  src={currentBook.cover}
                  alt={`${currentBook.title} by ${currentBook.author} cover`}
                  fill
                  sizes="(max-width: 767px) 240px, 288px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-12">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#DB5E81] px-4 py-2 text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-white">
                  CURRENTLY READING
                </span>
                <span className="rounded-full border border-[#DB5E81]/20 bg-[#DB5E81]/[0.06] px-3 py-1.5 text-xs font-body font-medium text-black/60">
                  {currentBook.month}
                </span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[0.95] text-black">
                {currentBook.title}
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-black/55 font-body">
                by {currentBook.author}
              </p>
              {currentBook.illustrator && (
                <p className="mt-1 text-sm text-black/45 font-body">
                  Illustrated by {currentBook.illustrator}
                </p>
              )}

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-brand border border-black/[0.07] bg-[#FFFDFE] p-4">
                  <p className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                    Selected reading period
                  </p>
                  <p className="mt-1 font-display font-semibold text-sm text-black">
                    {currentBook.month}
                  </p>
                </div>
                <div className="rounded-brand border border-[#DB5E81]/15 bg-[#DB5E81]/[0.05] p-4">
                  <p className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                    Meetup dates
                  </p>
                  {currentBook.meetupDates?.map((date) => (
                    <p key={date} className="mt-1 font-display font-semibold text-sm text-[#DB5E81]">
                      {date}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {currentBook.genre.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#DB5E81]/20 bg-[#DB5E81]/[0.07] px-3 py-1.5 text-xs font-body font-medium text-black/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-l-2 border-[#DB5E81]/40 pl-5">
                <p className="mb-2 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                  Community memory
                </p>
                <p className="text-sm sm:text-base text-black/70 font-body leading-7">
                  {currentBook.blurb}
                </p>
              </div>

              {(currentBook.joinLink || currentBook.goodreadsLink) && (
                <div className="mt-8 flex flex-wrap gap-3">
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
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
