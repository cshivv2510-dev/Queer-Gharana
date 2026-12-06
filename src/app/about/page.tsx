import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Queer Gharana",
  description:
    "Learn about Queer Gharana, a welcoming, community-led LGBTQIA+ safe space in Navi Mumbai for queer, trans, and non-binary people and allies.",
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
            A space for<br />
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>queer</span>{" "}
            culture.
          </h1>
          <p className="text-black/55 text-lg leading-relaxed max-w-xl">
            Queer Gharana is a welcoming, community-led LGBTQIA+ space in Navi Mumbai celebrating queer culture, identity, and expression. Rooted in the idea of “gharana” (a lineage, a family, a tradition of shared learning), we bring together queer, trans, and non-binary individuals and allies through events, workshops, performances, open mics, and community meetups that foster belonging and visibility. Whether you’re exploring your identity, looking for a queer-friendly community, or wanting to support and learn, you’ll find a safe, inclusive, and affirming space here. Everyone is welcome, just as they are. Follow us or get in touch to learn about upcoming events and ways to get involved.
          </p>
        </div>
      </section>

      {/* Mission + Values */}
      <section className="border-b border-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-7 lg:p-10 border-b lg:border-b-0 lg:border-r border-black reveal">
            <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-6"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              Our community
            </p>
            <p className="text-black/70 leading-relaxed mb-5">
              Queer Gharana brings queer, trans, and non-binary people and allies together to celebrate queer culture, identity, and expression in a safe, inclusive, and affirming space.
            </p>
            <p className="text-black/70 leading-relaxed">
              Through community gatherings, we create opportunities for belonging, visibility, connection, shared learning, and ways to get involved.
            </p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-black reveal">
            {[
              { icon: "🤝", title: "Community-led", body: "A welcoming space shaped around community." },
              { icon: "🔒", title: "Safe & affirming", body: "A queer-friendly space where everyone is welcome." },
              { icon: "📚", title: "Shared learning", body: "A gharana: a lineage, a family, a tradition of learning together." },
              { icon: "🌈", title: "Belonging & visibility", body: "Celebrating queer culture, identity, and expression." },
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
      <section className="py-12 lg:py-20 border-b border-black bg-white">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <h2
            className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            The story of Queer Gharana.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] border border-black">
            <div className="min-h-64 lg:border-r border-black" />
            <div className="min-h-48 border-t lg:border-t-0 border-black" />
          </div>
        </div>
      </section>

      {/* Meet the team */}
      <section className="py-12 lg:py-20 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <h2
            className="font-bold text-4xl lg:text-5xl text-black leading-tight mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            Meet the team.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((card) => (
              <div
                key={card}
                className="reveal border border-black hover:bg-[#DB5E81] transition-colors duration-200 group"
              >
                <div className="aspect-[4/3] bg-white border-b border-black group-hover:bg-white transition-colors" />
                <div className="min-h-40 p-6" />
              </div>
            ))}
          </div>
        </div>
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
                What is a gharana?
              </h2>
            </div>
            <div className="reveal space-y-5 text-black/65 leading-relaxed">
              <p>“Gharana” means a lineage, a family, a tradition of shared learning.</p>
              <p>Queer Gharana brings people together through events, workshops, performances, open mics, and community meetups that foster belonging, visibility, and connection.</p>
              <p>Whether you are exploring your identity, looking for a queer-friendly community, or wanting to support and learn, everyone is welcome here, just as they are.</p>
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
              Ways to connect.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-black">
            {[
              { title: "Events", body: "Come together and connect with the Queer Gharana community." },
              { title: "Workshops", body: "Make space for shared learning and expression." },
              { title: "Performances", body: "Celebrate queer culture and creativity." },
              { title: "Open mics", body: "Share voices and expression in a welcoming space." },
              { title: "Community meetups", body: "Build belonging and connection with others." },
            ].map((item, i, items) => (
              <div
                key={item.title}
                className={`reveal p-6 hover:bg-[#DB5E81] transition-colors duration-200 group ${
                  i % 3 !== 2 ? "border-r border-black" : ""
                } ${i < items.length - 3 ? "border-b border-black" : ""}`}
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
