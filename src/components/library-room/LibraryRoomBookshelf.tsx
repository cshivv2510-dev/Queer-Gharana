"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Book } from "@/lib/data/books";

type PastReadsArchiveProps = {
  books: Book[];
  variant?: "archive" | "main";
};

export default function LibraryRoomBookshelf({
  books,
  variant = "archive",
}: PastReadsArchiveProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const isMain = variant === "main";

  useEffect(() => {
    if (!selectedBook) return;

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [selectedBook]);

  const closeModal = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      dialogRef.current?.close();
      setSelectedBook(null);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 180);
  };

  const openModal = (book: Book) => {
    setIsClosing(false);
    setSelectedBook(book);
  };

  return (
    <>
      <section className={`relative overflow-hidden border-b border-[#DB5E81]/15 ${isMain ? "bg-[#FCF7F9]" : "bg-[#FDF4F7]"} py-14 lg:py-20`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-8 h-64 w-64 rounded-full bg-[#DB5E81]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-5rem] bottom-[-8rem] h-72 w-72 rounded-full bg-[#C7B6E8]/20 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-display font-semibold uppercase tracking-[0.18em] text-[#DB5E81]">
              {isMain ? "Our Reading Journey" : "The Library Room Archive"}
            </p>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-black mb-4">
              {isMain ? "The Digital Bookshelf" : "Past Reads"}
            </h1>
            <p className="text-base sm:text-lg text-black/60 font-body leading-relaxed">
              {isMain
                ? "Explore our current read and the books from our community reading journey."
                : "Every book we've read together. A record of our queer reading history, the gatherings around it, and the conversations we carried with us."}
            </p>
          </div>

          <div className="mb-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-black/10" />
            <p className="text-xs font-display font-semibold uppercase tracking-[0.16em] text-black/35">
              {isMain ? `${books.length} books in the collection` : `${books.length} books read`}
            </p>
            <span className="h-px flex-1 bg-black/10" />
          </div>

          <div className={`grid grid-cols-1 gap-5 lg:gap-7 ${isMain ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
            {books.map((book, index) => (
              <button
                key={book.id}
                type="button"
                onClick={() => openModal(book)}
                aria-label={`Open details for ${book.title}`}
                className="past-read-card group text-left rounded-brand-lg border border-[#DB5E81]/15 bg-white/90 p-4 sm:p-5 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-[#DB5E81]/40 hover:shadow-[0_18px_45px_rgba(219,94,129,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FDF4F7]"
              >
                <div className="relative mb-5 flex min-h-72 sm:min-h-80 items-center justify-center overflow-hidden rounded-brand bg-[linear-gradient(145deg,#fff_0%,#FDF0F4_55%,#F2ECF8_100%)] border border-black/[0.06]">
                  {book.isCurrentMonth && (
                    <span className="absolute left-3 top-3 z-20 rounded-full bg-[#DB5E81] px-3 py-1 text-[9px] font-display font-semibold uppercase tracking-[0.12em] text-white shadow-soft">
                      Currently reading
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-3 font-display font-black text-5xl text-[#DB5E81]/[0.08]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-8 bottom-7 h-5 rounded-[50%] bg-[#DB5E81]/20 blur-lg transition-all duration-300 group-hover:bg-[#DB5E81]/30 group-hover:blur-xl" />
                  <div className="past-read-cover relative z-10 w-[58%] max-w-44 aspect-[2/3] overflow-hidden rounded-brand shadow-[8px_10px_24px_rgba(73,43,53,0.22)] ring-1 ring-black/10 transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-[1deg] group-hover:scale-[1.035]">
                    <Image
                      src={book.cover}
                      alt={`${book.title} by ${book.author} cover`}
                      fill
                      sizes="(max-width: 767px) 58vw, (max-width: 1024px) 28vw, 176px"
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute bottom-3 right-4 rounded-full border border-[#DB5E81]/20 bg-white/85 px-3 py-1 text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-[#DB5E81] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    View details
                  </span>
                </div>

                <div className="px-1 pb-1">
                  <p className="mb-2 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#DB5E81]">
                    Selected: {book.month}
                  </p>
                  <h2 className="font-display font-bold text-xl sm:text-2xl leading-tight text-black transition-colors duration-200 group-hover:text-[#DB5E81]">
                    {book.title}
                  </h2>
                  <p className="mt-2 text-sm text-black/55 font-body">by {book.author}</p>
                  {book.illustrator && (
                    <p className="mt-1 text-xs text-black/45 font-body">
                      Illustrated by {book.illustrator}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedBook && (
        <dialog
          ref={dialogRef}
          aria-labelledby="past-read-modal-title"
          onCancel={(event) => {
            event.preventDefault();
            closeModal();
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-[100] m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-transparent p-0 text-black backdrop:bg-black/55 backdrop:backdrop-blur-sm [&[open]]:flex [&[open]]:items-center [&[open]]:justify-center"
        >
          <div
            role="document"
            className={`relative m-3 sm:m-6 max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] w-full max-w-[920px] overflow-y-auto rounded-brand-lg border border-[#DB5E81]/25 bg-[linear-gradient(135deg,#FFFDFE_0%,#FDF1F5_55%,#F4EFFA_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.28)] ${
              isClosing ? "past-read-modal-out" : "past-read-modal-in"
            }`}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close book details"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-xl text-black shadow-soft transition-colors hover:border-[#DB5E81] hover:bg-[#DB5E81] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-2"
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(260px,38%)_1fr]">
              <div className="relative flex min-h-72 md:min-h-[620px] items-center justify-center overflow-hidden rounded-t-brand-lg md:rounded-l-brand-lg md:rounded-tr-none border-b md:border-b-0 md:border-r border-black/10 bg-[radial-gradient(circle_at_50%_40%,rgba(219,94,129,0.18),transparent_48%),linear-gradient(145deg,#FFF_0%,#F7EAF0_100%)] p-8">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_20%,#DB5E81_0,transparent_1.5px)] [background-size:18px_18px]" />
                <div className="relative w-52 sm:w-60 md:w-[78%] max-w-72 aspect-[2/3] overflow-hidden rounded-brand shadow-[12px_16px_36px_rgba(73,43,53,0.28)] ring-1 ring-black/10">
                  <Image
                    src={selectedBook.cover}
                    alt={`${selectedBook.title} by ${selectedBook.author} cover`}
                    fill
                    sizes="(max-width: 767px) 240px, 288px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 pr-14 sm:pr-16">
                <p className="mb-3 text-xs font-display font-semibold uppercase tracking-[0.16em] text-[#DB5E81]">
                  {selectedBook.isCurrentMonth ? "Currently Reading" : "Past Read"}
                </p>
                <h2
                  id="past-read-modal-title"
                  className="font-display font-bold text-3xl sm:text-4xl leading-tight text-black"
                >
                  {selectedBook.title}
                </h2>
                <p className="mt-3 text-base text-black/55 font-body">
                  by {selectedBook.author}
                </p>
                {selectedBook.illustrator && (
                  <p className="mt-1 text-sm text-black/45 font-body">
                    Illustrated by {selectedBook.illustrator}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-brand border border-black/[0.07] bg-white/75 p-4">
                    <p className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                      Selected
                    </p>
                    <p className="mt-1 font-display font-semibold text-sm text-black">
                      {selectedBook.month}
                    </p>
                  </div>
                  <div className="rounded-brand border border-[#DB5E81]/15 bg-[#DB5E81]/[0.05] p-4">
                    <p className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                      Meetup
                    </p>
                    {selectedBook.meetupDates?.map((date) => (
                      <p key={date} className="mt-1 font-display font-semibold text-sm text-[#DB5E81]">
                        {date}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-3 text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedBook.genre.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#DB5E81]/20 bg-[#DB5E81]/[0.07] px-3 py-1.5 text-xs font-body font-medium text-black/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-l-2 border-[#DB5E81]/40 pl-5">
                  <p className="text-[10px] mb-2 font-display font-semibold uppercase tracking-[0.14em] text-black/35">
                    Community memory
                  </p>
                  <p className="text-sm sm:text-base text-black/70 font-body leading-7">
                    {selectedBook.blurb}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </dialog>
      )}

      <style jsx>{`
        .past-read-modal-in {
          animation: pastReadModalIn 220ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .past-read-modal-out {
          animation: pastReadModalOut 180ms cubic-bezier(0.4, 0, 1, 1);
        }
        @keyframes pastReadModalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes pastReadModalOut {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          to {
            opacity: 0;
            transform: translateY(8px) scale(0.985);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .past-read-card,
          .past-read-cover,
          .past-read-modal-in,
          .past-read-modal-out {
            transition: none;
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
