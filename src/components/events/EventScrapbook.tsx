"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Event } from "@/lib/data/events";

const categoryLabels: Record<Event["category"], string> = {
  workshop: "Workshop",
  social: "Social",
  "book-club": "Book club",
  panel: "Panel",
  celebration: "Celebration",
};

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function EventPoster({ event, priority = false }: { event: Event; priority?: boolean }) {
  const [imageVisible, setImageVisible] = useState(true);
  const posterSrc = event.image ? `/Queer-Gharana${event.image}` : "";

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-brand-lg border border-black/10 bg-[linear-gradient(145deg,#FCF7F9_0%,#FDF4F7_55%,#C7B6E8_100%)]">
      {imageVisible && event.image ? (
        <Image
          src={posterSrc}
          alt={`${event.title} poster`}
          fill
          sizes="(max-width: 1024px) 90vw, 360px"
          unoptimized
          priority={priority}
          className="object-cover"
          onError={() => setImageVisible(false)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <span className="self-start rounded-full border border-[#DB5E81]/35 bg-white/80 px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#DB5E81]">
            {categoryLabels[event.category]}
          </span>
          <h3 className="font-display text-xl font-black leading-tight text-black">
            {event.title}
          </h3>
        </div>
      )}
    </div>
  );
}

export function EventPhotoGallery({
  event,
  photos,
}: {
  event: Event;
  photos: { src: string; caption: string }[];
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") setSelectedIndex(null);
      if (keyboardEvent.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + photos.length) % photos.length
        );
      }
      if (keyboardEvent.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photos.length, selectedIndex]);

  if (photos.length === 0) return null;

  const showPrevious = () =>
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );
  const showNext = () =>
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % photos.length
    );

  return (
    <>
      <div className="mt-7">
        <p
          className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-black/45"
          style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
        >
          Photobooth memories
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open photo ${index + 1}: ${photo.caption}`}
              className="group bg-white p-2 pb-5 shadow-[5px_7px_18px_rgba(73,43,53,0.12)] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81]"
              style={{ transform: `rotate(${index % 2 === 0 ? "-1.5deg" : "1.5deg"})` }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-[#FDF4F7]">
                <Image
                  src={`/Queer-Gharana${photo.src}`}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <p className="mt-2 px-1 text-left text-xs leading-snug text-black/60">
                {photo.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} photo lightbox`}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onMouseDown={(mouseEvent) => {
            if (mouseEvent.target === mouseEvent.currentTarget) setSelectedIndex(null);
          }}
          onTouchStart={(touchEvent) => {
            touchStartX.current = touchEvent.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(touchEvent) => {
            if (touchStartX.current === null) return;
            const endX = touchEvent.changedTouches[0]?.clientX ?? touchStartX.current;
            const distance = endX - touchStartX.current;
            if (Math.abs(distance) > 45) {
              if (distance < 0) showNext();
              else showPrevious();
            }
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-2xl text-white transition-colors hover:border-[#DB5E81] hover:bg-[#DB5E81]"
          >
            ×
          </button>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-xl text-white transition-colors hover:border-[#DB5E81] hover:bg-[#DB5E81] sm:left-8"
          >
            ‹
          </button>
          <figure className="flex max-h-[calc(100dvh-7rem)] max-w-5xl flex-col items-center">
            <Image
              src={`/Queer-Gharana${photos[selectedIndex].src}`}
              alt={photos[selectedIndex].caption}
              width={1200}
              height={1500}
              unoptimized
              className="max-h-[calc(100dvh-10rem)] max-w-full object-contain"
            />
            <figcaption className="mt-4 max-w-xl text-center text-sm text-white/85">
              {photos[selectedIndex].caption}
            </figcaption>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/55">
              {selectedIndex + 1} / {photos.length}
            </p>
          </figure>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-xl text-white transition-colors hover:border-[#DB5E81] hover:bg-[#DB5E81] sm:right-8"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}

export function OfficialEventCard({ event }: { event: Event }) {
  return (
    <article className="group grid max-w-4xl grid-cols-1 gap-4 rounded-brand-lg border border-[#DB5E81]/15 bg-white/90 p-3 shadow-soft lg:grid-cols-[minmax(160px,200px)_minmax(0,1fr)] lg:p-4">
      <Link href={`/events/${event.slug}/`} aria-label={`View ${event.title}`} className="block">
        <EventPoster event={event} />
      </Link>
      <div className="flex flex-col justify-between py-1">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-[#DB5E81]/30 bg-[#DB5E81]/[0.08] px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-[#DB5E81]">
              {categoryLabels[event.category]}
            </span>
            <span className="rounded-full border border-[#DB5E81]/20 bg-[#FDF4F7] px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-black/55">
              {event.isPast
                ? "Past event"
                : event.status === "confirmed"
                  ? "Confirmed"
                  : event.status === "upcoming"
                    ? "Upcoming"
                    : event.isOnline
                      ? "Upcoming online"
                      : "Upcoming"}
            </span>
          </div>
          <h2 className="font-display text-xl font-bold leading-tight text-black sm:text-2xl">
            <Link href={`/events/${event.slug}/`} className="transition-colors group-hover:text-[#DB5E81]">
              {event.title}
            </Link>
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-black/55 sm:grid-cols-2">
            <p>{formatDate(event.date)} · {event.time}</p>
            <p>{event.location}</p>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/65">{event.description}</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href={`/events/${event.slug}/`}
            className="inline-flex self-start text-sm font-semibold text-[#DB5E81] underline decoration-[#DB5E81] underline-offset-4"
          >
            View event details →
          </Link>
          {!event.isPast && event.rsvpLink && (
            <a
              href={event.rsvpLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mag btn-filled text-sm"
            >
              Register Now →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
