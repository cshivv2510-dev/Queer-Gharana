import Link from "next/link";
import type { Book } from "@/lib/data/books";
import Button from "./Button";

type BookFeatureCardProps = {
  book: Book;
  featured?: boolean;
};

export default function BookFeatureCard({
  book,
  featured = false,
}: BookFeatureCardProps) {
  if (featured) {
    return (
      <div className="bg-white rounded-brand-xl border border-black/6 shadow-soft-md overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Book cover */}
          <div className="md:w-56 lg:w-64 flex-shrink-0 bg-gradient-to-br from-[#DB5E81]/20 to-[#DB5E81]/5 flex items-center justify-center p-8 min-h-52">
            <div className="w-32 aspect-[2/3] rounded-lg bg-gradient-to-br from-[#DB5E81] to-[#C24A6B] shadow-brand-md flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-lg opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.5)_10px,rgba(255,255,255,0.5)_11px)]" />
              <span className="font-display font-black text-white/90 text-xs text-center px-2 leading-tight">
                {book.title}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-7 flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold">
                  📚 Book of the Month
                </span>
                <span className="text-xs text-black/45 font-body">{book.month}</span>
              </div>
              <h3 className="font-display font-black text-2xl text-black leading-tight mb-1">
                {book.title}
              </h3>
              <p className="text-base text-black/50 font-body">by {book.author}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {book.genre.map((g) => (
                <span
                  key={g}
                  className="px-2 py-0.5 rounded bg-[#FDF8F9] text-xs text-black/55 font-body border border-black/6"
                >
                  {g}
                </span>
              ))}
            </div>

            <p className="text-sm text-black/65 font-body leading-relaxed">
              {book.blurb}
            </p>

            {book.discussionDate && (
              <p className="text-sm text-[#DB5E81] font-display font-semibold">
                📅 Next session:{" "}
                {new Date(book.discussionDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </p>
            )}

            {book.joinLink && (
              <div className="flex gap-3 flex-wrap">
                <Button href={book.joinLink} variant="primary" size="sm" target="_blank">
                  Join the discussion →
                </Button>
                <Button
                  href="/library-room/book-of-the-month"
                  variant="secondary"
                  size="sm"
                >
                  Learn more
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Archive card (compact)
  return (
    <Link
      href={`/library-room/archive`}
      className="group flex gap-4 p-4 bg-white rounded-brand border border-black/6 shadow-soft hover:shadow-brand hover:border-[#DB5E81]/20 transition-all duration-200"
    >
      {/* Mini cover */}
      <div className="w-14 aspect-[2/3] rounded-lg bg-gradient-to-br from-[#DB5E81] to-[#C24A6B] flex-shrink-0 flex items-center justify-center shadow-brand">
        <span className="font-display font-bold text-white/80 text-[8px] text-center px-1 leading-tight">
          {book.title.slice(0, 20)}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-[10px] text-black/40 font-body mb-0.5">{book.month}</p>
        <h4 className="font-display font-bold text-sm text-black group-hover:text-[#DB5E81] transition-colors leading-snug line-clamp-2">
          {book.title}
        </h4>
        <p className="text-xs text-black/50 font-body mt-0.5">by {book.author}</p>
      </div>
    </Link>
  );
}
