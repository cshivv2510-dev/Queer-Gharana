import type { Metadata } from "next";
import Link from "next/link";
import {
  officialArchiveClassifications,
  unofficialEvents,
  upcomingEvents,
  pastEvents,
  nextUpcomingEvent,
} from "@/lib/data/events";
import {
  EventPhotoGallery,
  OfficialEventCard,
  EventPoster,
} from "@/components/events/EventScrapbook";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Queer Gharana’s inclusive LGBTQIA+ space in Navi Mumbai brings people together through queer events, workshops, performances, open mics, and community meetups.",
};

function formatFeaturedDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function EventsPage() {
  const remainingUpcomingEvents = upcomingEvents.filter(
    (event) => event.id !== nextUpcomingEvent?.id
  );

  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      <section className="border-b border-black bg-black py-16 lg:py-24">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p
            className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#DB5E81]"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            What&apos;s on
          </p>
          <h1
            className="font-bold leading-[0.9] tracking-[-0.04em] text-white"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(3rem, 9vw, 8rem)" }}
          >
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent" }}>Events.</span>
          </h1>
        </div>
      </section>

      {nextUpcomingEvent && (
        <section className="border-b border-black bg-[#DB5E81] py-10 lg:py-14">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
            <div className="mb-6 flex items-center gap-3">
              <p
                className="text-xs font-bold uppercase tracking-[0.18em] text-white/70"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Upcoming Event
              </p>
              <span className="-rotate-2 rounded-full border-2 border-white bg-white px-3 py-1 text-[10px] font-semibold text-[#DB5E81]">
                Next up
              </span>
            </div>
            <article className="group grid max-w-5xl grid-cols-1 gap-5 rounded-brand-lg border-2 border-white/30 bg-white/95 p-4 shadow-[6px_6px_0_rgba(0,0,0,0.12)] lg:grid-cols-[minmax(180px,260px)_minmax(0,1fr)] lg:p-6">
              <Link href={`/events/${nextUpcomingEvent.slug}/`} aria-label={`View ${nextUpcomingEvent.title}`} className="block">
                <EventPoster event={nextUpcomingEvent} priority />
              </Link>
              <div className="flex flex-col justify-center">
                <span className="mb-3 w-fit rounded-full border border-[#DB5E81]/30 bg-white px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-[#DB5E81]">
                  {nextUpcomingEvent.status === "confirmed" ? "Confirmed" : "Upcoming"}
                </span>
                <h2
                  className="text-3xl font-bold leading-tight text-black sm:text-4xl"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {nextUpcomingEvent.title}
                </h2>
                <p className="mt-3 text-sm font-semibold text-[#DB5E81]">
                  {formatFeaturedDate(nextUpcomingEvent.date)}
                </p>
                <p className="mt-1 text-sm text-black/55">{nextUpcomingEvent.location}</p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-black/65">
                  {nextUpcomingEvent.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/events/${nextUpcomingEvent.slug}/`}
                    className="btn-mag btn-outline text-sm"
                  >
                    View Event Details →
                  </Link>
                  <a
                    href={nextUpcomingEvent.rsvpLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-mag btn-filled text-sm"
                  >
                    Register Now →
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {remainingUpcomingEvents.length > 0 && (
        <section className="border-b border-black bg-white py-14 lg:py-20">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
            <p
              className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#DB5E81]"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              Upcoming Events
            </p>
            <h2
              className="mb-8 font-bold text-4xl leading-tight text-black lg:text-5xl"
              style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
            >
              More to look forward to
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {remainingUpcomingEvents.map((event) => (
                <OfficialEventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      {pastEvents.length > 0 && (
        <section className="border-b border-black bg-[#FCF7F9] py-14 lg:py-20">
          <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <p
                  className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#DB5E81]"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  From the archive
                </p>
                <h2
                  className="font-bold text-4xl leading-tight text-black lg:text-5xl"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  Official Events
                </h2>
              </div>
              <span className="-rotate-2 rounded-full border-2 border-[#DB5E81] bg-white px-4 py-2 text-xs font-semibold text-[#DB5E81] shadow-[3px_3px_0_rgba(219,94,129,0.18)]">
                {pastEvents.length} memories
              </span>
            </div>
            <div className="space-y-10">
              {pastEvents.map((event) => (
                <div key={event.id}>
                  <OfficialEventCard event={event} />
                  {event.gallery?.length ? (
                    <EventPhotoGallery event={event} photos={event.gallery} />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-10 border-t border-black/10 pt-7">
              <p
                className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Official archive
              </p>
              <div className="flex flex-wrap gap-2">
                {officialArchiveClassifications.map((name) => (
                  <span
                    key={name}
                    className="-rotate-[0.5deg] rounded-full border border-[#DB5E81]/25 bg-white px-3 py-1.5 text-xs text-black/60"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-black bg-[#FDF4F7] py-14 lg:py-20">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p
            className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#DB5E81]"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            Community-led
          </p>
          <h2
            className="mb-6 font-bold text-4xl leading-tight text-black lg:text-5xl"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
            Unofficial Gatherings
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {unofficialEvents.map((name, index) => (
              <div
                key={name}
                className="rotate-[0.75deg] border border-black/10 bg-white p-5 text-center shadow-[4px_5px_14px_rgba(73,43,53,0.08)"
                style={{ transform: `rotate(${index % 2 === 0 ? "-1deg" : "1deg"})` }}
              >
                <p
                  className="font-bold text-lg text-black"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-12">
        <div className="max-w-screen-xl mx-auto flex flex-col items-center justify-between gap-6 px-5 sm:flex-row lg:px-10">
          <h2
            className="text-center text-2xl font-bold text-white sm:text-left"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
          >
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
