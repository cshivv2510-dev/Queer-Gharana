import type { Metadata } from "next";
import Link from "next/link";
import { teamMembers } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Queer Gharana was built by the community, for the community.",
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>

      {/* Hero */}
      <section className="border-b border-black py-20 lg:py-32 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            Who we are
          </p>
          <h1
            className="font-bold text-black leading-[0.9] tracking-[-0.04em] mb-10"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            We built the<br />
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>space</span>{" "}
            we needed.
          </h1>
          <p className="text-black/55 text-lg leading-relaxed max-w-xl">
            There wasn&apos;t a place that felt like both home and resource — so we made one.
          </p>
        </div>
      </section>

      {/* Mission + Values */}
      <section className="border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-black reveal">
            <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-6"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              Our mission
            </p>
            <p className="text-black/70 leading-relaxed mb-5">
              To build a digital and physical home for queer people in India — one that offers real resources, real community, and space to be exactly who you are.
            </p>
            <p className="text-black/70 leading-relaxed mb-5">
              We believe community is a political act. Showing up for each other — with accurate mental health resources, book clubs, honest storytelling — is not just nice to have. It is necessary.
            </p>
            <p className="text-black/70 leading-relaxed">
              Queer Gharana is community-led and queer-run. No corporate parent, no NGO agenda. Just people building what they needed.
            </p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-black reveal">
            {[
              { icon: "🤝", title: "Community first", body: "Everything in service of the community, not a brand." },
              { icon: "🔒", title: "Safety & care", body: "We take our safe space commitment seriously." },
              { icon: "📚", title: "Learning together", body: "Growing collectively through books, resources, stories." },
              { icon: "🌈", title: "Radical welcome", body: "All queer identities. No exceptions, no hierarchies." },
            ].map((v) => (
              <div key={v.title} className="p-8 hover:bg-[#DB5E81] hover:text-white transition-colors duration-200 group">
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

      {/* Origin story */}
      <section className="py-20 lg:py-28 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12">
            <div className="reveal">
              <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                The origin
              </p>
              <h2 className="font-bold text-4xl text-black leading-snug"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                How it started.
              </h2>
            </div>
            <div className="reveal space-y-5 text-black/65 leading-relaxed">
              <p>Queer Gharana started in 2023 in a group chat. A few friends tired of how hard it was to find a queer-affirming therapist. Tired of performative events. Tired of explaining themselves.</p>
              <p>The idea was simple: build the directory that needed to exist. Run the events they wanted to attend. Write what needed to be written.</p>
              <p>Three years later — 2,000+ members, 40+ events, a book club, a resource database, and a blog that refuses to be sanitized. Still figuring it out. Together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-end justify-between mb-12 pb-4 border-b border-black">
            <h2 className="font-bold text-4xl lg:text-5xl text-black leading-none"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              The collective.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-black">
            {teamMembers.map((m, i) => (
              <div
                key={m.id}
                className={`reveal p-8 hover:bg-[#DB5E81] transition-colors duration-200 group ${
                  i % 3 !== 2 ? "border-r border-black" : ""
                } ${i < teamMembers.length - 3 ? "border-b border-black" : ""}`}
              >
                <div className="w-12 h-12 rounded-sm bg-black group-hover:bg-white flex items-center justify-center mb-4 transition-colors">
                  <span className="text-white group-hover:text-[#DB5E81] font-bold text-sm transition-colors">
                    {m.name.split(" ").map((n: string) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-black group-hover:text-white mb-0.5"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  {m.name}
                </h3>
                <p className="text-xs text-[#DB5E81] group-hover:text-white/80 font-semibold mb-0.5">{m.role}</p>
                <p className="text-xs text-black/35 group-hover:text-white/50 mb-3">{m.pronouns}</p>
                <p className="text-sm text-black/60 group-hover:text-white/80 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
