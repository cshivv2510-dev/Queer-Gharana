import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { events } from "@/lib/data/events";

type Props = { params: Promise<{ "event-slug": string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { "event-slug": slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.description,
  };
}

export async function generateStaticParams() {
  return events.map((e) => ({ "event-slug": e.slug }));
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const categoryLabels: Record<string, string> = {
  workshop: "Workshop",
  social: "Social",
  "book-club": "Book Club",
  panel: "Panel",
  celebration: "Celebration",
};

export default async function EventDetailPage({ params }: Props) {
  const { "event-slug": slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#FDF8F9] border-b border-black/6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-body text-black/40">
            <Link href="/" className="hover:text-[#DB5E81] transition-colors">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/events" className="hover:text-[#DB5E81] transition-colors">Events</Link>
            <span aria-hidden="true">›</span>
            <span className="text-black/70 truncate">{event.title}</span>
          </nav>
        </div>
      </div>

      <article className="py-14 lg:py-20 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="px-2.5 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold">
              {categoryLabels[event.category] || event.category}
            </span>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body font-medium ${event.isOnline ? "bg-green-50 text-green-700" : "bg-black/6 text-black/60"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${event.isOnline ? "bg-green-500" : "bg-black/40"}`} aria-hidden="true" />
              {event.isOnline ? event.platform || "Online" : "In-person"}
            </span>
            {event.isPast && (
              <span className="px-2.5 py-1 rounded-full bg-black/6 text-black/40 text-xs font-body">
                Past event
              </span>
            )}
          </div>

          <h1 className="font-display font-black text-black mb-6 leading-tight">
            {event.title}
          </h1>

          {/* Details card */}
          <div className="bg-[#FDF8F9] rounded-brand-lg border border-black/8 p-6 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-brand bg-[#DB5E81]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4.5 h-4.5 text-[#DB5E81]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-black/40 font-body mb-0.5">Date & Time</p>
                  <p className="font-display font-semibold text-black text-sm">{formatDate(event.date)}</p>
                  <p className="text-sm text-black/60 font-body">{event.time}{event.endTime ? ` – ${event.endTime}` : ""}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-brand bg-[#DB5E81]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4.5 h-4.5 text-[#DB5E81]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-black/40 font-body mb-0.5">Location</p>
                  <p className="font-display font-semibold text-black text-sm">{event.location}</p>
                  {event.isOnline && event.platform && (
                    <p className="text-sm text-black/60 font-body">via {event.platform}</p>
                  )}
                </div>
              </div>

              {event.capacity && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-brand bg-[#DB5E81]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4.5 h-4.5 text-[#DB5E81]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-black/40 font-body mb-0.5">Capacity</p>
                    <p className="font-display font-semibold text-black text-sm">{event.capacity} people</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-brand bg-[#DB5E81]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4.5 h-4.5 text-[#DB5E81]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-black/40 font-body mb-0.5">Hosted by</p>
                  <p className="font-display font-semibold text-black text-sm">{event.host}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full description */}
          <div className="prose prose-lg max-w-none mb-10">
            {event.fullDescription.split("\n\n").map((para, i) => (
              <p key={i} className="text-black/75 font-body leading-relaxed mb-4">{para}</p>
            ))}
          </div>

          {/* RSVP */}
          {!event.isPast && event.rsvpLink && (
            <div className="bg-[#DB5E81]/8 rounded-brand-lg border border-[#DB5E81]/15 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <p className="font-display font-bold text-black mb-1">Ready to join us?</p>
                <p className="text-sm text-black/60 font-body">RSVP to save your spot — spaces are limited.</p>
              </div>
              <Button href={event.rsvpLink} variant="primary" target="_blank">
                RSVP Now →
              </Button>
            </div>
          )}

          {/* Map placeholder (in-person only) */}
          {!event.isOnline && (
            <div className="mt-8 rounded-brand-lg border border-black/8 bg-[#FDF8F9] h-48 flex items-center justify-center">
              <div className="text-center text-black/30">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-sm font-body">Map: {event.location}</p>
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
