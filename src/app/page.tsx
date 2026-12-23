import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { currentBook } from "@/lib/data/books";
import { nextUpcomingEvent } from "@/lib/data/events";
import { resourceCategories } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: { absolute: "Queer Gharana" },
  description:
    "Queer Gharana is an inclusive LGBTQIA+ community space in Navi Mumbai for queer, trans, and non-binary people and allies. Join queer events, workshops, performances, open mics, and meetups.",
};

/* ── Marquee items ── */
const marqueeItems = [
  "Community", "★", "Resources", "✦", "Events", "◆",
  "Book Club", "★", "Stories", "✦", "Safe Spaces", "◆",
  "Community", "★", "Resources", "✦", "Events", "◆",
  "Book Club", "★", "Stories", "✦", "Safe Spaces", "◆",
];

function formatFeaturedDate(date: string) {
  const eventDate = new Date(`${date}T12:00:00`);
  return {
    day: eventDate.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: eventDate.toLocaleDateString("en-IN", { month: "short" }).toUpperCase(),
    year: eventDate.toLocaleDateString("en-IN", { year: "numeric" }),
  };
}

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>

      {/* ━━━━━━ HERO ━━━━━━ */}
      <section className="min-h-[92vh] flex flex-col justify-between border-b border-black pt-12 lg:pt-0 overflow-hidden bg-white">
        {/* Top label strip */}
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 w-full">
          <div className="flex items-center justify-between py-4 border-b border-black/10">
            <span className="pill text-black/40 border-black/20 text-[10px]">Est. 2026</span>
            <span className="pill text-[#DB5E81] border-[#DB5E81]">Community-led</span>
          </div>
        </div>

        {/* Main headline */}
        <div className="flex-1 flex items-start">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10 w-full py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-0 items-end">
              <div>
                <h1
                  className="font-bold leading-[0.9] tracking-[-0.04em] text-black"
                  style={{
                    fontFamily: "'Clash Display', system-ui, sans-serif",
                    fontSize: "clamp(2.5rem, 7vw, 7rem)",
                  }}
                >
                  Many identities,<br />
                  <span className="text-outline block mt-1 sm:mt-2" style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
                    one home.
                  </span>
                </h1>
              </div>

              {/* Right column — CTA */}
              <div className="flex flex-col justify-end gap-8 pb-1 lg:pl-16 lg:w-72">
                <p className="text-black/55 text-sm leading-relaxed">
                  Queer Gharana is an inclusive, community-led LGBTQIA+ space in Navi Mumbai where queer people can find connection and belonging.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-mag btn-filled text-center text-sm"
                  >
                    Join Now
                  </Link>
                  <Link href="/events/" className="btn-mag btn-outline text-center text-sm">
                    Events
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="border-t border-black bg-[#DB5E81] overflow-hidden">
          <div className="marquee-track py-3">
            {marqueeItems.map((item, i) => (
              <span
                key={i}
                className="px-6 text-white text-sm font-semibold tracking-widest uppercase whitespace-nowrap"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━ COMMUNITY INTRODUCTION ━━━━━━ */}
      <section className="py-16 lg:py-20 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="mx-auto max-w-4xl text-center">
            <h2
              className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-6"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              What does{" "}
              <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>
                Gharana
              </span>{" "}
              mean?
            </h2>
            <p className="text-black/60 text-base leading-relaxed max-w-3xl mx-auto">
              Gharana means a lineage, a family, and a tradition of shared learning. Queer Gharana is an LGBTQIA+ community in Navi Mumbai, built around the idea of chosen family—a place where queer people can connect, form friendships, and belong.
            </p>
            <Link
              href="/about/"
              className="inline-flex mt-6 text-sm font-semibold text-[#DB5E81] underline underline-offset-4"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━ FEATURED UPCOMING EVENT ━━━━━━ */}
      <section className="py-14 lg:py-28 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          {/* Section label */}
          <div className="flex items-end justify-between mb-12 pb-4 border-b border-black">
            <h2
              className="font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-black leading-none"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Upcoming{" "}
              <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>
                events.
              </span>
            </h2>
            <Link
              href="/events/"
              className="hidden sm:inline-flex btn-mag btn-outline text-sm"
            >
              Explore Events →
            </Link>
          </div>

          {nextUpcomingEvent && (() => {
            const featuredDate = formatFeaturedDate(nextUpcomingEvent.date);
            return (
              <article className="reveal overflow-hidden border-2 border-black bg-[#FCF7F9] shadow-[8px_8px_0_rgba(199,182,232,0.65)]">
                <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)]">
                  <div className="flex min-h-[220px] items-center justify-center border-b-2 border-black bg-[#DB5E81] p-6 text-center sm:min-h-[260px] lg:border-b-0 lg:border-r-2">
                    <div className="text-white">
                      <p
                        className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/75"
                        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                      >
                        Upcoming
                      </p>
                      <p
                        className="text-7xl font-bold leading-none tracking-tight"
                        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                      >
                        {featuredDate.day}
                      </p>
                      <p
                        className="mt-2 text-sm font-bold tracking-[0.18em]"
                        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                      >
                        {featuredDate.month} {featuredDate.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#DB5E81]/30 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#DB5E81]">
                        Workshop
                      </span>
                      <span className="rounded-full border border-[#C7B6E8] bg-[#C7B6E8]/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-black/60">
                        {nextUpcomingEvent.location}
                      </span>
                    </div>
                    <h3
                      className="mb-4 text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-5xl"
                      style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                    >
                      {nextUpcomingEvent.title}
                    </h3>
                    <p className="mb-7 max-w-2xl text-sm leading-7 text-black/65 sm:text-base">
                      {nextUpcomingEvent.description}
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <Link href={`/events/${nextUpcomingEvent.slug}/`} className="btn-mag btn-filled text-center text-sm">
                        View Event →
                      </Link>
                      <Link href="/events/" className="btn-mag btn-outline text-center text-sm">
                        Explore Events →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })()}

          <div className="mt-8 sm:hidden">
            <Link href="/events/" className="btn-mag btn-outline w-full justify-center text-sm">
              Explore Events →
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━ LIBRARY ROOM — big feature ━━━━━━ */}
      <section className="border-b border-black overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left — black bg */}
          <div className="bg-black p-6 sm:p-8 lg:p-16 flex flex-col justify-between gap-8 sm:gap-10 min-h-[340px] lg:min-h-[400px] reveal">
            <div className="flex items-center justify-between">
              <span
                className="pill text-white border-white/30 text-[10px]"
              >
                The Library Room
              </span>
              <span className="text-white/20 text-3xl">📚</span>
            </div>

            <div>
              <p className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                Queer stories &amp; shared reading
              </p>
              <h2
                className="font-bold text-4xl lg:text-5xl text-white leading-tight mb-6"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                The Library{" "}
                <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
                  Room.
                </span>
              </h2>
              <p className="text-white/55 text-sm leading-relaxed max-w-sm">
                A space for reading queer stories and sharing perspectives. Details about future selections and gatherings will be shared when confirmed.
              </p>
            </div>

            <Link href="/library-room" className="btn-mag btn-outline-pink self-start text-sm">
              Explore The Library Room →
            </Link>
          </div>

          {/* Right — current read */}
          {currentBook && (
            <div className="bg-[#DB5E81] p-6 sm:p-8 lg:p-16 flex flex-col justify-center reveal">
              <p
                className="text-white/70 text-xs font-bold tracking-widest uppercase mb-6"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                CURRENTLY READING
              </p>
              <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 items-center sm:items-start">
                <div className="relative w-28 sm:w-32 lg:w-36 aspect-[2/3] flex-shrink-0 overflow-hidden rounded-brand shadow-[8px_10px_24px_rgba(73,43,53,0.22)] ring-1 ring-white/30">
                  <Image
                    src={currentBook.cover}
                    alt={`${currentBook.title} by ${currentBook.author} cover`}
                    fill
                    sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 144px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 text-center sm:text-left">
                  <h3
                    className="font-bold text-3xl lg:text-4xl text-white leading-tight mb-2"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {currentBook.title}
                  </h3>
                  <p className="text-white/75 text-sm mb-4">by {currentBook.author}</p>
                  <p className="text-white/85 text-sm leading-relaxed max-w-md mb-6">
                    {currentBook.blurb}
                  </p>
                  <Link
                    href="/library-room/book-of-the-month/"
                    className="btn-mag btn-outline border-white text-white hover:bg-white hover:text-[#DB5E81] text-sm"
                  >
                    See Current Read →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ━━━━━━ RESOURCES — icon grid ━━━━━━ */}
      <section className="py-14 lg:py-28 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            {/* Label */}
            <div className="reveal lg:sticky lg:top-28">
              <p className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                You&apos;re not alone
              </p>
              <h2
                className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-6"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Find support &amp;{" "}
                <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>
                  resources.
                </span>
              </h2>
              <p className="text-black/55 text-sm leading-relaxed mb-8">
                Explore categories for mental health, legal support, and safe spaces.
              </p>
              <Link href="/resources/directory" className="btn-mag btn-filled text-sm">
                Explore resource categories →
              </Link>
            </div>

            {/* Resource tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-black divide-y divide-black sm:divide-y-0 sm:divide-x">
              {resourceCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`${cat.slug}/`}
                  className="reveal group p-7 flex items-start sm:flex-col sm:justify-center sm:items-center gap-4 sm:text-center hover:bg-[#DB5E81] transition-colors duration-200 border-black"
                >
                  <span className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    {cat.icon}
                  </span>
                  <div>
                    <h3
                      className="font-bold text-base text-black group-hover:text-white transition-colors mb-1"
                      style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                    >
                      {cat.label}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━ JOIN CTA — full bleed ━━━━━━ */}
      <section className="bg-black relative overflow-hidden py-12 sm:py-16 lg:py-36">
        {/* Pink radial glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(219,94,129,0.18) 0%, transparent 70%)" }}
        />

        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 text-center relative reveal">
          <p
            className="text-[#DB5E81] text-xs font-bold tracking-[0.25em] uppercase mb-5 sm:mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            The door is always open
          </p>
          <h2
            className="font-bold text-white leading-[0.9] tracking-tight mb-6 sm:mb-8"
            style={{
              fontFamily: "'Clash Display', system-ui, sans-serif",
              fontSize: "clamp(2.5rem, 7vw, 6rem)",
            }}
          >
            Ready to find<br />
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
              your people?
            </span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base mb-7 sm:mb-10 max-w-md mx-auto leading-relaxed">
            Follow us or get in touch to learn about upcoming events and ways to get involved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mag btn-filled text-base"
            >
              Join Gharana →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
