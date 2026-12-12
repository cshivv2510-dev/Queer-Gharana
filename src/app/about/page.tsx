import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MeetTheTeam from "@/components/about/MeetTheTeam";

export const metadata: Metadata = {
  title: "About Queer Gharana",
  description:
    "Queer Gharana is a private, application-based LGBTQIA+ community founded in Navi Mumbai on 30 May 2026.",
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>

      {/* Hero */}
      <section className="border-b border-black py-12 lg:py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            Who we are
          </p>
          <h1
            className="font-bold text-black leading-[0.9] tracking-[-0.04em] mb-10"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            A chosen<br />
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>family.</span>
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_minmax(320px,1fr)] gap-10 lg:gap-16 items-center">
            <div className="text-black/55 text-lg leading-relaxed max-w-xl space-y-5">
              <p>
                Queer Gharana is a community for LGBTQIA+ people, founded in Navi Mumbai on 30 May 2026.
              </p>
              <p>
                We are a space built around the idea of a chosen family: a place where queer people can exist openly, share their thoughts, make friends, and belong without having to look beyond their own communities to find connection.
              </p>
              <p>
                Our vision is a world where every queer person, regardless of their age, background or stage of coming out, has a safe space, a community and a chosen family within reach.
              </p>
            </div>
            <div className="mx-auto lg:mx-0 w-full max-w-lg flex flex-col items-center">
              <div className="relative w-28 sm:w-32 lg:w-36 aspect-square">
                <Image
                  src="/Queer-Gharana/queer-gharana-logo.png"
                  alt="Queer Gharana logo"
                  fill
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 144px"
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="relative mt-3 w-full h-36 sm:h-40 lg:h-44">
                <Image
                  src="/Queer-Gharana/QG_text.png"
                  alt="Queer Gharana name logo"
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  unoptimized
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Values */}
      <section className="border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-7 lg:p-10 border-b lg:border-b-0 lg:border-r border-black reveal space-y-5">
            <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-6"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              Our Community
            </p>
            <p className="text-black/70 leading-relaxed mb-5">
              Queer Gharana is a private, application-based, member-first community. Unlike collectives that primarily centre around public events and social gatherings, we focus on building a community where members can form lasting connections and friendships.
            </p>
            <p className="text-black/70 leading-relaxed">
              Our community is for LGBTQIA+ individuals, with a core audience of 16 to 27-year-olds and older members welcome as well. Membership is application-based, with each application reviewed by the co-founders to help maintain a safe and trusted space.
            </p>
            <p className="text-black/70 leading-relaxed">
              We bring people together through shared interests and experiences, from book clubs and karaoke to creative activities, outings and conversations.
            </p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-black reveal">
            {[
              { icon: "🤝", title: "Member-first", body: "A private, application-based community." },
              { icon: "🔒", title: "A trusted space", body: "Each application is reviewed by the co-founders." },
              { icon: "📚", title: "Shared interests", body: "Book clubs and karaoke, creative activities, outings and conversations." },
              { icon: "🌈", title: "LGBTQIA+ community", body: "A core audience of 16 to 27-year-olds, with older members welcome as well." },
            ].map((v) => (
              <div key={v.title} className="p-6 hover:bg-[#DB5E81] hover:text-white transition-colors duration-200 group">
                <div className="text-2xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-base mb-2 group-hover:text-white"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  {v.title}
                </h3>
                <p className="text-xs text-black/55 group-hover:text-white/80 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The story of Queer Gharana */}
      <section className="py-12 lg:py-20 border-b border-black bg-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <h2
            className="font-bold text-4xl lg:text-5xl leading-tight mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            <span className="text-white">The Story of </span>
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>
              Queer Gharana
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border border-white/30">
            <div className="p-6 lg:p-8 lg:border-r border-white/30 space-y-5 leading-relaxed">
              <p className="text-white/85">
                Queer Gharana began with three people who shared a common realisation: finding a sense of queer community shouldn&apos;t be difficult. For many LGBTQIA+ individuals, finding safe spaces, meeting like-minded people and building meaningful connections can be challenging, particularly when opportunities to do so are limited.
              </p>
              <p className="text-white/85">
                The three co-founders met at a Pride event in Mumbai in January 2026. Through their own experiences, they recognised that queer community shouldn&apos;t be limited to meeting people at occasional events and gatherings; there was a need for something more lasting, where people could build friendships, develop relationships and find a community they could consistently be part of. What started as a shared conversation came to life as Queer Gharana on 30 May 2026, in Navi Mumbai.
              </p>
            </div>
            <div className="p-6 lg:p-8 border-t lg:border-t-0 border-white/30 leading-relaxed">
              <p className="text-white/85">
                What began in one place is only the beginning. We hope to take Queer Gharana beyond its roots, bringing more LGBTQIA+ people together and creating opportunities for them to find the friendships, relationships and sense of community that inspired us to start Queer Gharana in the first place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the team */}
      <section className="py-12 lg:py-20 border-b border-black bg-[#fafafa]">
        <MeetTheTeam />
      </section>

      {/* What Gharana means */}
      <section className="py-12 lg:py-20 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-10">
            <div className="reveal">
              <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                The meaning
              </p>
              <h2 className="font-bold text-4xl text-black leading-snug"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                What Gharana Means
              </h2>
            </div>
            <div className="reveal space-y-5 text-black/65 leading-relaxed">
              <p>
                The word gharana traditionally refers to a lineage or house, a family bound by shared traditions, values and experiences.
              </p>
              <p>
                For us, it represents something a little different: a chosen family. A home we find, rather than one we&apos;re born into. A place where we can exist without having to explain ourselves, and where relationships are built on mutual respect, trust and understanding.
              </p>
              <p>
                We may come from different backgrounds and have different stories, but Gharana is where those stories come together.
              </p>
              <p className="font-bold text-black">A chosen home. A place to belong.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to connect */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-black">
            <h2 className="font-bold text-4xl lg:text-5xl text-black leading-none"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              Ways to Connect
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-black">
            {[
              {
                title: "Become a Member",
                body: "Interested in joining Queer Gharana? Fill out our registration form to become a member. All registrations are reviewed by our co-founders.",
                link: {
                  href: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
                  text: "Register ↗",
                  external: true,
                },
              },
              {
                title: "Attend Our Gatherings",
                body: "From book clubs and creative activities to karaoke and outings, our gatherings give members opportunities to connect beyond the digital space.",
                link: null,
              },
              {
                title: "Collaborate With Us",
                body: "Have an initiative, an event idea or a project you'd like to work on with us? Reach out to explore a collaboration.",
                link: {
                  href: "/contact",
                  text: "Contact us →",
                  external: false,
                },
              },
            ].map((item, i, items) => (
              <div
                key={item.title}
                className={`reveal p-6 hover:bg-[#DB5E81] transition-colors duration-200 group ${
                  i < items.length - 1 ? "border-b sm:border-b-0 sm:border-r border-black" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-sm bg-black group-hover:bg-white flex items-center justify-center mb-4 transition-colors">
                  <span className="text-white group-hover:text-[#DB5E81] font-bold text-sm transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-black group-hover:text-white mb-0.5"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-sm text-black/60 group-hover:text-white/80 leading-relaxed">{item.body}</p>
                {item.link && (
                  item.link.external ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 text-sm font-semibold text-black group-hover:text-white underline underline-offset-4"
                    >
                      {item.link.text}
                    </a>
                  ) : (
                    <Link
                      href={item.link.href}
                      className="inline-block mt-4 text-sm font-semibold text-black group-hover:text-white underline underline-offset-4"
                    >
                      {item.link.text}
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 border-t border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 text-center reveal">
          <h2
            className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-4"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            Stay Connected
          </h2>
          <p className="text-black/65 leading-relaxed max-w-2xl mx-auto mb-6">
            Follow us on Instagram for community updates, upcoming gatherings and everything happening at Queer Gharana.
          </p>
          <a
            href="https://www.instagram.com/queer.gharana/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex btn-mag btn-filled text-sm"
          >
            Follow us on Instagram ↗
          </a>
          <p
            className="font-bold text-2xl lg:text-3xl text-[#DB5E81] mt-10"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            Find your people. Find your place. Find your Gharana.
          </p>
        </div>
      </section>
    </div>
  );
}
