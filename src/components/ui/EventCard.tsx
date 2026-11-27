import Link from "next/link";
import type { Event } from "@/lib/data/events";
import Button from "./Button";

type EventCardProps = {
  event: Event;
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const categoryColors: Record<string, string> = {
  workshop: "bg-purple-100 text-purple-700",
  social: "bg-blue-100 text-blue-700",
  "book-club": "bg-amber-100 text-amber-700",
  panel: "bg-teal-100 text-teal-700",
  celebration: "bg-rose-100 text-rose-700",
};

const categoryLabels: Record<string, string> = {
  workshop: "Workshop",
  social: "Social",
  "book-club": "Book Club",
  panel: "Panel",
  celebration: "Celebration",
};

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="group bg-white rounded-brand-lg border border-black/6 shadow-soft hover:shadow-soft-md hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Top accent bar */}
      <div className="h-1.5 w-full bg-[#DB5E81]" />

      <div className="p-6 flex flex-col flex-1 gap-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-display font-semibold ${
              categoryColors[event.category] || "bg-gray-100 text-gray-600"
            }`}
          >
            {categoryLabels[event.category] || event.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body font-medium ${
              event.isOnline
                ? "bg-green-50 text-green-700"
                : "bg-[#DB5E81]/10 text-[#DB5E81]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                event.isOnline ? "bg-green-500" : "bg-[#DB5E81]"
              }`}
              aria-hidden="true"
            />
            {event.isOnline ? event.platform || "Online" : "In-person"}
          </span>
        </div>

        {/* Title */}
        <Link href={`/events/${event.slug}`}>
          <h3 className="font-display font-bold text-xl text-black group-hover:text-[#DB5E81] transition-colors duration-200 leading-tight">
            {event.title}
          </h3>
        </Link>

        {/* Date & location */}
        <div className="flex flex-col gap-1.5 text-sm text-black/55 font-body">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formatDate(event.date)} · {event.time}{event.endTime ? ` – ${event.endTime}` : ""}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-black/65 font-body leading-relaxed line-clamp-3 flex-1">
          {event.description}
        </p>

        {/* CTA */}
        <div className="pt-2">
          <Button href={`/events/${event.slug}`} variant="primary" size="sm">
            RSVP / Details →
          </Button>
        </div>
      </div>
    </article>
  );
}
