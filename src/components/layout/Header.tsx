"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";


const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Events", href: "/events" },
  { label: "Library Room", href: "/library-room" },
  { label: "Blogs", href: "/blogs" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      dialogRef.current?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialogRef.current?.close();
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setMenuOpen(false), 0);
    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  return (
    <>
      <header
        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white border-b border-black" : "bg-white"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-14 lg:h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group" aria-label="Queer Gharana">
              <Image
                src="/Queer-Gharana/queer-gharana-logo.png"
                alt="Queer Gharana Logo"
                width={70}
                height={70}
                unoptimized
                className="w-14 h-14 object-contain"
              />
              <div className="relative w-36 sm:w-44 h-14 shrink-0 overflow-hidden">
                <Image
                  src="/Queer-Gharana/Text_logo.png"
                  alt="Queer Gharana Text Logo"
                  width={1200}
                  height={896}
                  unoptimized
                  className="absolute left-0 top-1/2 w-full max-w-none -translate-y-1/2 object-contain"
                />
              </div>
            </Link>

            {/* Desktop nav — centered */}
            <nav className="hidden lg:flex items-center gap-0" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium transition-colors duration-150 hover-underline ${
                      active ? "text-[#DB5E81]" : "text-black hover:text-[#DB5E81]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA + hamburger */}
            <div className="flex items-center gap-3">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-mag btn-filled text-sm px-5 py-2.5"
              >
                Join ↗
              </Link>
              <button
                onClick={() => setMenuOpen(true)}
                className="lg:hidden w-11 h-11 flex flex-col justify-center items-center gap-1.5 group"
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <span className="block w-5 h-[1.5px] bg-black transition-all duration-300 group-hover:w-6" />
                <span className="block w-6 h-[1.5px] bg-black" />
                <span className="block w-4 h-[1.5px] bg-black transition-all duration-300 group-hover:w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile nav dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setMenuOpen(false)}
        onCancel={() => setMenuOpen(false)}
        className="fixed inset-0 w-full h-dvh max-w-none max-h-none m-0 bg-black p-0 overflow-hidden
          [&[open]]:flex [&[open]]:flex-col"
        aria-label="Mobile navigation"
        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
      >
        <div className="flex flex-col h-full min-h-0 px-4 sm:px-6 py-5 sm:py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <div className="flex items-center gap-2.5">
              <Image
                src="/Queer-Gharana/queer-gharana-logo.png"
                alt="Queer Gharana Logo"
                width={70}
                height={70}
                unoptimized
                className="w-14 h-14 object-contain"
              />
              <div className="relative w-36 sm:w-44 h-14 shrink-0 overflow-hidden">
                <Image
                  src="/Queer-Gharana/Text_logo.png"
                  alt="Queer Gharana Text Logo"
                  width={1200}
                  height={896}
                  unoptimized
                  className="absolute left-0 top-1/2 w-full max-w-none -translate-y-1/2 object-contain"
                />
              </div>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-11 h-11 flex items-center justify-center text-white hover:text-[#DB5E81] transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-2 flex-1 min-h-0 overflow-y-auto" aria-label="Mobile navigation links">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-4xl md:text-5xl font-bold text-white hover:text-[#DB5E81] transition-colors duration-200 py-1 border-b border-white/10"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 sm:mt-8">
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-mag btn-filled w-full justify-center text-base"
            >
              Join the Gharana →
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
