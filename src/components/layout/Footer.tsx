"use client";

import { useState } from "react";
import Link from "next/link";

const cols = [
  {
    label: "Explore",
    links: [
      { label: "About", href: "/about" },
      { label: "Events", href: "/events" },
      { label: "Resources", href: "/resources" },
      { label: "Blogs", href: "/blogs" },
    ],
  },
  {
    label: "Community",
    links: [
      { label: "The Library Room", href: "/library-room" },
      { label: "Join the Gharana", href: "/join" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Safe Space Guidelines", href: "/legal/safe-space-guidelines" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com", symbol: "IG" },
  { label: "Twitter / X", href: "https://twitter.com", symbol: "X" },
  { label: "LinkedIn", href: "https://linkedin.com", symbol: "LI" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setDone(true);
  };

  return (
    <footer
      className="bg-black text-white border-t border-white/10"
      style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}
      aria-label="Site footer"
    >
      {/* Top strip — newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p
                className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-2"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Stay connected
              </p>
              <h2
                className="font-bold text-2xl lg:text-3xl text-white leading-tight"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                Get community updates in your inbox.
              </h2>
            </div>

            {done ? (
              <p className="text-[#DB5E81] font-semibold">
                You&apos;re in! ✦ Check your inbox soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-0 max-w-md w-full border border-white/20">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  aria-label="Email for newsletter"
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:bg-white/5 transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#DB5E81] text-white text-sm font-semibold hover:bg-[#C24A6B] transition-colors whitespace-nowrap border-l border-white/10"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  Subscribe →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Middle — nav links */}
      <div className="border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-sm bg-[#DB5E81] flex items-center justify-center">
                  <span className="text-white text-xs font-bold tracking-tighter">QG</span>
                </div>
                <span
                  className="font-bold text-white text-sm"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  Queer Gharana
                </span>
              </Link>
              <p className="text-white/40 text-xs leading-relaxed max-w-[180px]">
                Community-led. Queer-run. Built with care.
              </p>
              <div className="flex gap-3 mt-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-8 h-8 border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/50 hover:border-[#DB5E81] hover:text-[#DB5E81] transition-colors"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                  >
                    {s.symbol}
                  </a>
                ))}
              </div>
            </div>

            {/* Link cols */}
            {cols.map((col) => (
              <div key={col.label}>
                <p
                  className="text-white/30 text-[10px] font-bold tracking-[0.15em] uppercase mb-4"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  {col.label}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/60 text-sm hover:text-white transition-colors hover-underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-screen-xl mx-auto px-5 lg:px-10 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Queer Gharana. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">
            Made with care. 🌸
          </p>
        </div>
      </div>
    </footer>
  );
}
