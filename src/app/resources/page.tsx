import type { Metadata } from "next";
import Link from "next/link";
import { resourceCategories } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "Resources",
  description: "Curated LGBTQ+ affirming mental health resources, legal support, and safe spaces in India.",
};

export default function ResourcesPage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      <section className="border-b border-black py-20 lg:py-28 bg-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            You&apos;re not alone
          </p>
          <h1
            className="font-bold text-white leading-[0.9] tracking-[-0.04em] mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            Find support &amp;{" "}
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>resources.</span>
          </h1>
          <p className="text-white/55 text-base leading-relaxed max-w-lg mb-8">
            Everything here is curated by the community, updated regularly, chosen with care.
          </p>
          <Link href="/resources/directory" className="btn-mag btn-filled text-sm inline-flex">
            Search the full directory →
          </Link>
        </div>
      </section>

      <section className="py-0">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-black border-t-0">
            {resourceCategories.map((cat, i) => (
              cat.id === "legal" ? (
                <div
                  key={cat.id}
                  className={`reveal p-8 lg:p-10 flex flex-col gap-4 border-black ${
                    i % 3 !== 2 ? "border-r" : ""
                  } ${i < resourceCategories.length - 3 ? "border-b" : ""}`}
                >
                  <span className="text-4xl">{cat.icon}</span>
                  <h2 className="font-bold text-2xl text-black"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    {cat.label}
                  </h2>
                  <p className="text-sm text-black/55 leading-relaxed flex-1">{cat.description}</p>
                  <p className="text-sm font-semibold text-[#DB5E81]"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    Legal spaces coming soon
                  </p>
                </div>
              ) : (
                <Link
                  key={cat.id}
                  href={cat.slug}
                  className={`reveal group p-8 lg:p-10 flex flex-col gap-4 hover:bg-[#DB5E81] transition-colors duration-200 border-black ${
                    i % 3 !== 2 ? "border-r" : ""
                  } ${i < resourceCategories.length - 3 ? "border-b" : ""}`}
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
                  <h2 className="font-bold text-2xl text-black group-hover:text-white"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    {cat.label}
                  </h2>
                  <p className="text-sm text-black/55 group-hover:text-white/80 leading-relaxed flex-1">{cat.description}</p>
                  <span className="text-sm font-semibold text-[#DB5E81] group-hover:text-white"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    Explore →
                  </span>
                </Link>
              )
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-black py-8">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 text-center">
          <p className="text-sm text-black/50">
            Notice something missing?{" "}
            <a href="mailto:resources@queergharana.in" className="text-[#DB5E81] font-semibold hover:underline">
              Submit a resource →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
