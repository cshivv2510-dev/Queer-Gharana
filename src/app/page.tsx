import type { Metadata } from "next";
import Link from "next/link";
import { featuredEvents } from "@/lib/data/events";
import { featuredPosts } from "@/lib/data/blogs";
import { resourceCategories } from "@/lib/data/resources";
import { currentBook } from "@/lib/data/books";

export const metadata: Metadata = {
  title: "Queer Gharana — A Safe Space for Queer Culture & Community",
  description:
    "A home for queer culture, stories, and community in India. Resources, events, book club, and stories that reflect who you are.",
};

/* ── Marquee items ── */
const marqueeItems = [
  "Community", "★", "Resources", "✦", "Events", "◆",
  "Book Club", "★", "Stories", "✦", "Safe Spaces", "◆",
  "Community", "★", "Resources", "✦", "Events", "◆",
  "Book Club", "★", "Stories", "✦", "Safe Spaces", "◆",
];

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>

      {/* ━━━━━━ HERO ━━━━━━ */}
      <section className="min-h-[92vh] flex flex-col justify-between border-b border-black pt-12 lg:pt-0 overflow-hidden bg-white">
        {/* Top label strip */}
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 w-full">
          <div className="flex items-center justify-between py-4 border-b border-black/10">
            <span className="pill text-black/40 border-black/20 text-[10px]">Est. 2023</span>
            <span className="pill text-[#DB5E81] border-[#DB5E81]">Community-led</span>
          </div>
        </div>

        {/* Main headline */}
        <div className="flex-1 flex items-center">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10 w-full py-10 lg:py-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-0 items-end">
              <div>
                <h1
                  className="font-bold leading-[0.9] tracking-[-0.04em] text-black"
                  style={{
                    fontFamily: "'Clash Display', system-ui, sans-serif",
                    fontSize: "clamp(3.5rem, 10vw, 9rem)",
                  }}
                >
                  A home for<br />
                  <span className="text-outline" style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
                    queer
                  </span>{" "}
                  people.
                </h1>
              </div>

              {/* Right column — stats + CTA */}
              <div className="flex flex-col justify-end gap-8 pb-1 lg:pl-16 lg:w-72">
                <p className="text-black/55 text-sm leading-relaxed">
                  Resources, events, stories, and community for queer people in India.
                  Built by the community, for the community.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <Link href="/resources" className="btn-mag btn-filled text-center text-sm">
                    Find Resources ↗
                  </Link>
                  <Link href="/events" className="btn-mag btn-outline text-center text-sm">
                    See Events
                  </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-0 border border-black/10 divide-x divide-black/10">
                  {[
                    { num: "2K+", label: "Members" },
                    { num: "40+", label: "Events" },
                    { num: "3", label: "Cities" },
                  ].map((s) => (
                    <div key={s.label} className="p-3 text-center">
                      <p
                        className="font-bold text-xl text-black leading-none"
                        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                      >
                        {s.num}
                      </p>
                      <p className="text-[10px] text-black/40 uppercase tracking-widest mt-1">{s.label}</p>
                    </div>
                  ))}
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

      {/* ━━━━━━ WHAT WE DO — 3-col grid ━━━━━━ */}
      <section className="border-b border-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black">
            {[
              {
                num: "01",
                title: "Resources",
                body: "A curated directory of LGBTQ+ affirming therapists, legal aid, and safe spaces — regularly updated.",
                href: "/resources",
                cta: "Find support →",
              },
              {
                num: "02",
                title: "Events",
                body: "Workshops, panels, social gatherings, and book sessions — online and in-person across India.",
                href: "/events",
                cta: "See what's on →",
              },
              {
                num: "03",
                title: "The Library Room",
                body: "Our monthly queer book club. Reading stories that reflect us, together.",
                href: "/library-room",
                cta: "Join the club →",
              },
            ].map((col) => (
              <div key={col.num} className="reveal p-8 lg:p-10 flex flex-col gap-6 group hover:bg-[#DB5E81] transition-colors duration-300">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold text-black/25 group-hover:text-white/50 tracking-widest"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {col.num}
                  </span>
                  <span className="text-2xl group-hover:scale-125 transition-transform duration-200">✦</span>
                </div>
                <h3
                  className="font-bold text-3xl text-black group-hover:text-white leading-none"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {col.title}
                </h3>
                <p className="text-sm text-black/60 group-hover:text-white/80 leading-relaxed flex-1">{col.body}</p>
                <Link
                  href={col.href}
                  className="text-sm font-semibold text-[#DB5E81] group-hover:text-white underline underline-offset-4"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {col.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━ EVENTS — editorial list ━━━━━━ */}
      <section className="py-20 lg:py-28 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          {/* Section label */}
          <div className="flex items-end justify-between mb-12 pb-4 border-b border-black">
            <h2
              className="font-bold text-5xl lg:text-6xl tracking-tight text-black leading-none"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              What&apos;s{" "}
              <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>
                on.
              </span>
            </h2>
            <Link
              href="/events"
              className="hidden sm:inline-flex btn-mag btn-outline text-sm"
            >
              All events →
            </Link>
          </div>

          {/* Event list */}
          <div className="flex flex-col divide-y divide-black/10">
            {featuredEvents.slice(0, 3).map((event, i) => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="reveal group flex flex-col sm:flex-row sm:items-center gap-4 py-6 hover:bg-[#fafafa] -mx-5 px-5 transition-colors duration-200"
              >
                <span
                  className="text-[#DB5E81] font-bold text-xs tracking-widest uppercase w-6 shrink-0"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-bold text-lg lg:text-xl text-black group-hover:text-[#DB5E81] transition-colors leading-snug"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {event.title}
                  </h3>
                </div>
                <div className="flex items-center gap-6 text-xs text-black/40 shrink-0">
                  <span>{event.date}</span>
                  <span className="hidden sm:block">{event.location}</span>
                  <span
                    className={`pill ${event.isOnline ? "text-green-700 border-green-700" : "text-black/50 border-black/20"}`}
                  >
                    {event.isOnline ? "Online" : "In-person"}
                  </span>
                </div>
                <span className="text-black/20 group-hover:text-[#DB5E81] transition-colors ml-2 text-lg" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Link href="/events" className="btn-mag btn-outline w-full justify-center text-sm">
              All events →
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━ LIBRARY ROOM — big feature ━━━━━━ */}
      <section className="border-b border-black overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left — black bg */}
          <div className="bg-black p-10 lg:p-16 flex flex-col justify-between gap-10 min-h-[400px] reveal">
            <div className="flex items-center justify-between">
              <span
                className="pill text-white border-white/30 text-[10px]"
              >
                Sub-brand
              </span>
              <span className="text-white/20 text-3xl">📚</span>
            </div>

            <div>
              <p className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                Monthly book club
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
                Reading queer stories together. One book a month, one community session, zero pressure to perform.
              </p>
            </div>

            <Link href="/library-room" className="btn-mag btn-outline-pink self-start text-sm">
              Explore the club →
            </Link>
          </div>

          {/* Right — current book feature */}
          {currentBook && (
            <div className="bg-[#DB5E81] p-10 lg:p-16 flex flex-col gap-6 justify-center reveal">
              <p className="text-white/60 text-xs font-bold tracking-widest uppercase"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                This month&apos;s pick — {currentBook.month}
              </p>

              {/* Book "cover" */}
              <div className="w-32 aspect-[2/3] bg-black/20 border-2 border-white/20 rounded-sm flex items-end p-3 shadow-[8px_8px_0_rgba(0,0,0,0.2)]">
                <p className="text-white text-xs font-bold leading-tight">{currentBook.title}</p>
              </div>

              <div>
                <h3
                  className="font-bold text-2xl text-white leading-snug mb-1"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {currentBook.title}
                </h3>
                <p className="text-white/70 text-sm mb-3">by {currentBook.author}</p>
                <div className="flex flex-wrap gap-1.5">
                  {currentBook.genre.slice(0, 3).map((g) => (
                    <span key={g} className="pill text-white border-white/30 text-[10px]">{g}</span>
                  ))}
                </div>
              </div>

              <Link href="/library-room/book-of-the-month" className="btn-mag btn-outline border-white text-white hover:bg-white hover:text-[#DB5E81] self-start text-sm">
                Read more →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ━━━━━━ BLOGS — masonry-ish editorial grid ━━━━━━ */}
      <section className="py-20 lg:py-28 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between mb-12 pb-4 border-b border-black">
            <h2
              className="font-bold text-5xl lg:text-6xl tracking-tight text-black leading-none"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Stories{" "}
              <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>worth</span>
              {" "}reading.
            </h2>
            <Link href="/blogs" className="hidden sm:inline-flex btn-mag btn-outline text-sm">
              All stories →
            </Link>
          </div>

          {/* Featured post — big */}
          {featuredPosts[0] && (
            <Link
              href={`/blogs/${featuredPosts[0].slug}`}
              className="reveal group block border border-black hover:shadow-[4px_4px_0_#DB5E81] transition-all duration-300 mb-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left — category block */}
                <div className="bg-[#fafafa] p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-black flex flex-col gap-4">
                  <span className="pill text-[#DB5E81] border-[#DB5E81] text-[10px]">
                    {featuredPosts[0].category}
                  </span>
                  <h3
                    className="font-bold text-2xl lg:text-3xl text-black group-hover:text-[#DB5E81] transition-colors leading-snug"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {featuredPosts[0].title}
                  </h3>
                </div>
                {/* Right — excerpt */}
                <div className="p-8 lg:p-12 flex flex-col justify-between gap-6">
                  <p className="text-black/60 text-sm leading-relaxed line-clamp-3">
                    {featuredPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#DB5E81] flex items-center justify-center text-white text-[10px] font-bold">
                        {featuredPosts[0].author.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-xs text-black/50">{featuredPosts[0].author.name}</span>
                    </div>
                    <span className="text-xs text-black/30">{featuredPosts[0].readingTime} min</span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Other posts — 2-col */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-black divide-x divide-black">
            {featuredPosts.slice(1, 3).map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="reveal group p-8 hover:bg-[#fafafa] transition-colors duration-200 flex flex-col gap-4"
              >
                <span className="pill text-[#DB5E81] border-[#DB5E81] text-[10px]">{post.category}</span>
                <h3
                  className="font-bold text-xl text-black group-hover:text-[#DB5E81] transition-colors leading-snug"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {post.title}
                </h3>
                <p className="text-sm text-black/50 leading-relaxed line-clamp-2 flex-1">{post.excerpt}</p>
                <span className="text-sm font-semibold text-[#DB5E81]" style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━ RESOURCES — icon grid ━━━━━━ */}
      <section className="py-20 lg:py-28 border-b border-black bg-[#fafafa]">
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
                Curated with care. Real resources, regularly updated by the community.
              </p>
              <Link href="/resources/directory" className="btn-mag btn-filled text-sm">
                Search directory →
              </Link>
            </div>

            {/* Resource tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-black">
              {resourceCategories.map((cat, i) => (
                <Link
                  key={cat.id}
                  href={cat.slug}
                  className={`reveal group p-7 flex items-start gap-4 hover:bg-[#DB5E81] transition-colors duration-200 border-black ${
                    i % 2 === 0 && i < resourceCategories.length - 1 ? "border-r" : ""
                  } ${i < resourceCategories.length - 2 ? "border-b" : ""}`}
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
                    <p className="text-xs text-black/50 group-hover:text-white/70 transition-colors leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━ JOIN CTA — full bleed ━━━━━━ */}
      <section className="bg-black relative overflow-hidden py-24 lg:py-36">
        {/* Pink radial glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(219,94,129,0.18) 0%, transparent 70%)" }}
        />

        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 text-center relative reveal">
          <p
            className="text-[#DB5E81] text-xs font-bold tracking-[0.25em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            The door is always open
          </p>
          <h2
            className="font-bold text-white leading-[0.9] tracking-tight mb-8"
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
          <p className="text-white/50 text-base mb-10 max-w-md mx-auto leading-relaxed">
            Join the Gharana — get community updates, event invites, resource drops, and a space where you don&apos;t have to explain yourself.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/join" className="btn-mag btn-filled text-base">
              Join the Gharana →
            </Link>
            <Link href="/about" className="btn-mag btn-outline text-white border-white text-base hover:bg-white hover:text-black">
              About us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
