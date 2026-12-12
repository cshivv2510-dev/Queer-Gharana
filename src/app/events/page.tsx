import type { Metadata } from "next";
import Link from "next/link";
import { upcomingEvents, pastEvents } from "@/lib/data/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Queer Gharana’s inclusive LGBTQIA+ space in Navi Mumbai brings people together through queer events, workshops, performances, open mics, and community meetups.",
};

export default function EventsPage() {
  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      {/* Hero */}
      <section className="border-b border-black py-20 lg:py-28 bg-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            What&apos;s on
          </p>
          <h1
            className="font-bold text-white leading-[0.9] tracking-[-0.04em]"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>Events.</span>
          </h1>
        </div>
      </section>

      {/* Upcoming */}
      <section className="py-16 lg:py-20 border-b border-black bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-8"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            {upcomingEvents.length > 0 ? `Coming up — ${upcomingEvents.length} events` : "Upcoming events"}
          </p>
          {upcomingEvents.length > 0 ? (
            <div className="flex flex-col divide-y divide-black/10">
              {upcomingEvents.map((event, i) => (
                <Link
                  key={event.id}
                  href={`/events/${event.slug}`}
                  className="reveal group flex flex-col sm:flex-row sm:items-center gap-4 py-6 hover:bg-[#fafafa] -mx-5 px-5 transition-colors"
                >
                  <span
                    className="text-[#DB5E81] font-bold text-xs tracking-widest w-6 shrink-0"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-bold text-xl text-black group-hover:text-[#DB5E81] transition-colors"
                      style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                    >
                      {event.title}
                    </h3>
                    <p className="text-sm text-black/50 mt-1 line-clamp-1">{event.description}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-black/40 shrink-0">
                    <span>{event.date}</span>
                    <span className="hidden sm:block">{event.location}</span>
                    <span className={`pill ${event.isOnline ? "text-green-700 border-green-700" : "text-black/40 border-black/20"}`}>
                      {event.isOnline ? "Online" : "In-person"}
                    </span>
                  </div>
                  <span className="text-black/20 group-hover:text-[#DB5E81] ml-2 text-xl transition-colors">→</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="reveal border border-black bg-[#fafafa] p-8 lg:p-10">
              <p
                className="text-[#DB5E81] text-xs font-bold tracking-widest uppercase mb-4"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Currently planning
              </p>
              <h2
                className="font-bold text-2xl lg:text-3xl text-black mb-3"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                We&apos;re planning what&apos;s next.
              </h2>
              <p className="text-black/55 text-sm leading-relaxed max-w-2xl mb-6">
                There are no confirmed upcoming event dates yet. Follow our official social channels for announcements when plans are ready.
              </p>
              <Link href="/contact" className="btn-mag btn-filled text-sm">
                Follow us for updates →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Past events */}
      {pastEvents.length > 0 && (
        <section className="py-16 lg:py-20 border-b border-black bg-[#fafafa]">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
            <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-8"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
              Archive — {pastEvents.length} past events
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-black">
              {pastEvents.map((event, i) => (
                <div
                  key={event.id}
                  className={`p-6 opacity-60 border-black ${i % 3 !== 2 ? "border-r" : ""} ${i < pastEvents.length - 3 ? "border-b" : ""}`}
                >
                  <span className="pill text-black/30 border-black/20 text-[10px] mb-3 inline-flex">Past</span>
                  <h3 className="font-bold text-base text-black mb-1"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    {event.title}
                  </h3>
                  <p className="text-xs text-black/45">{event.date} · {event.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Host CTA */}
      <section className="py-12 bg-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h2 className="font-bold text-2xl text-white"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            Want to host an event with us?
          </h2>
          <Link href="/contact" className="btn-mag btn-filled shrink-0 text-sm">
            Get in touch →
          </Link>
        </div>
      </section>
    </div>
  );
}
