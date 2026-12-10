import type { Metadata } from "next";
import Link from "next/link";
import { featuredPosts } from "@/lib/data/blogs";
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
        <div className="flex-1 flex items-center">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10 w-full py-10 lg:py-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-0 items-end">
              <div>
                <h1
                  className="font-bold leading-[0.9] tracking-[-0.04em] text-black"
                  style={{
                    fontFamily: "'Clash Display', system-ui, sans-serif",
                    fontSize: "clamp(2.75rem, 10vw, 9rem)",
                  }}
                >
                  Queer<br />
                  <span className="text-outline" style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
                    Gharana
                  </span>.
                </h1>
              </div>

              {/* Right column — CTA */}
              <div className="flex flex-col justify-end gap-8 pb-1 lg:pl-16 lg:w-72">
                <p className="text-black/55 text-sm leading-relaxed">
                  Queer Gharana is an inclusive, community-led LGBTQIA+ space in Navi Mumbai for queer, trans, and non-binary people and allies. We come together through events, workshops, performances, open mics, and community meetups to build belonging, visibility, and connection. Everyone is welcome, just as they are.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <Link href="/resources" className="btn-mag btn-filled text-center text-sm">
                    Find Resources ↗
                  </Link>
                  <Link href="/events" className="btn-mag btn-outline text-center text-sm">
                    See Events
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

      {/* ━━━━━━ WHAT WE DO ━━━━━━ */}
      <section className="border-b border-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 divide-y divide-black md:divide-x lg:divide-y-0">
            {[
              {
                num: "01",
                title: "Events",
                body: "Come together as queer, trans, non-binary people and allies.",
                href: "/events",
                cta: "Explore events →",
              },
              {
                num: "02",
                title: "Workshops",
                body: "Make space for shared learning and creativity.",
                href: "/events",
                cta: "Explore events →",
              },
              {
                num: "03",
                title: "Performances",
                body: "Celebrate queer culture and expression.",
                href: "/events",
                cta: "Explore events →",
              },
              {
                num: "04",
                title: "Open mics",
                body: "A space for sharing voices and creative expression.",
                href: "/events",
                cta: "Explore events →",
              },
              {
                num: "05",
                title: "Community meetups",
                body: "Build connection and belonging together.",
                href: "/events",
                cta: "Explore events →",
              },
            ].map((col) => (
              <div key={col.num} className="reveal p-6 sm:p-8 lg:p-10 flex flex-col gap-6 group hover:bg-[#DB5E81] transition-colors duration-300">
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

      {/* ━━━━━━ COMMUNITY INTRODUCTION ━━━━━━ */}
      <section className="py-16 lg:py-20 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20 items-start">
          <p
            className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            A shared way of learning
          </p>
          <div>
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
            <p className="text-black/60 text-base leading-relaxed max-w-3xl">
              Gharana means a lineage, a family, and a tradition of shared learning. Queer Gharana is a community-led space in Navi Mumbai where queer, trans, and non-binary people and allies come together to celebrate queer culture, identity, and expression—and build belonging, visibility, and connection.
            </p>
          </div>
        </div>
      </section>

      {/* ━━━━━━ EVENTS — planning update ━━━━━━ */}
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
              href="/events"
              className="hidden sm:inline-flex btn-mag btn-outline text-sm"
            >
              Past event archive →
            </Link>
          </div>

          <div className="reveal border border-black bg-[#fafafa] p-6 sm:p-8 lg:p-10">
            <p
              className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase mb-4"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Currently planning
            </p>
            <h3
              className="font-bold text-2xl lg:text-3xl text-black mb-3"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              We&apos;re planning what&apos;s next.
            </h3>
            <p className="text-black/55 text-sm leading-relaxed max-w-2xl mb-6">
              There are no confirmed upcoming event dates yet. Follow our official social channels for announcements when plans are ready.
            </p>
            <Link href="/contact" className="btn-mag btn-filled text-sm">
              Follow us for updates →
            </Link>
          </div>

          <div className="mt-8 sm:hidden">
            <Link href="/events" className="btn-mag btn-outline w-full justify-center text-sm">
              Past event archive →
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

          {/* Right — future updates */}
          <div className="bg-[#DB5E81] p-6 sm:p-8 lg:p-16 flex flex-col gap-6 justify-center reveal">
            <p className="text-white/60 text-xs font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              The Library Room updates
            </p>
            <h3
              className="font-bold text-3xl lg:text-4xl text-white leading-snug"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Next selection: to be announced.
            </h3>
            <p className="text-white/80 text-sm leading-relaxed max-w-md">
              Follow our official channels for news about future book selections and gatherings.
            </p>
            <Link href="/contact" className="btn-mag btn-outline border-white text-white hover:bg-white hover:text-[#DB5E81] self-start text-sm">
              Follow for updates →
            </Link>
          </div>
        </div>
      </section>

      {/* ━━━━━━ BLOGS — masonry-ish editorial grid ━━━━━━ */}
      <section className="py-14 lg:py-28 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between mb-12 pb-4 border-b border-black">
            <div>
              <h2
                className="font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-black leading-none"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Stories{" "}
                <span style={{ WebkitTextStroke: "2px #000", color: "transparent" }}>worth</span>
                {" "}reading.
              </h2>
              <p className="text-black/50 text-sm mt-4">
                Featured writing on queer identity, community, and culture.
              </p>
            </div>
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
                Browse listings for mental health, legal support, and safe spaces. Please confirm current details directly with each provider.
              </p>
              <Link href="/resources/directory" className="btn-mag btn-filled text-sm">
                Browse the directory →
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
      <section className="bg-black relative overflow-hidden py-16 lg:py-36">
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
            Follow us or get in touch to learn about upcoming events and ways to get involved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mag btn-filled text-base"
            >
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
