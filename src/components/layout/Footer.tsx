import Image from "next/image";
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

type SocialIconName = "instagram" | "x" | "threads" | "pinterest" | "youtube";

const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: "Instagram", href: "https://www.instagram.com/queer.gharana/", icon: "instagram" },
  { label: "X", href: "https://x.com/queer_gharana", icon: "x" },
  { label: "Threads", href: "https://www.threads.com/@queer.gharana", icon: "threads" },
  { label: "Pinterest", href: "https://in.pinterest.com/queergharana/", icon: "pinterest" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC2giJUFcj49d_HMtxjprzuw", icon: "youtube" },
];

function SocialIcon({ icon }: { icon: SocialIconName }) {
  const props = {
    className: "w-4 h-4",
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    focusable: false as const,
  };

  if (icon === "instagram") {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "x") {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M5 4 19 20M19 4 5 20" />
      </svg>
    );
  }

  if (icon === "threads") {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 8.2C17 5 14.9 3.5 12 3.5c-4.2 0-6.7 3.2-6.7 8.2 0 5.1 2.5 8.8 6.8 8.8 3.3 0 5.6-2.2 5.6-5.3 0-2.9-1.9-4.8-4.9-4.8-2.1 0-3.7 1.2-4.2 3" />
        <path d="M9.3 13.4c.8-1.8 2.2-2.8 4.1-2.8 2.4 0 4.1 1.8 4.1 4.4 0 2-1.2 3.3-2.8 3.3-1.4 0-2.3-1-2.3-2.3 0-1.1.7-1.9 1.7-1.9.9 0 1.5.6 1.5 1.5" />
      </svg>
    );
  }

  if (icon === "pinterest") {
    return (
      <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.8-.16-2.04.03-2.92l1.12-4.76s-.29-.57-.29-1.42c0-1.33.77-2.33 1.72-2.33.81 0 1.2.61 1.2 1.34 0 .82-.52 2.05-.78 3.19-.22.95.48 1.72 1.42 1.72 1.71 0 3.02-1.8 3.02-4.41 0-2.3-1.65-3.91-4-3.91-2.72 0-4.32 2.04-4.32 4.15 0 .82.32 1.71.72 2.19.08.1.09.19.07.29l-.27 1.09c-.04.18-.14.22-.33.13-1.2-.56-1.95-2.3-1.95-3.7 0-3.01 2.19-5.77 6.31-5.77 3.31 0 5.88 2.36 5.88 5.52 0 3.29-2.07 5.94-4.95 5.94-.97 0-1.88-.5-2.19-1.09l-.6 2.29c-.22.84-.81 1.89-1.21 2.53A10 10 0 1 0 12 2Z" />
      </svg>
    );
  }

  return (
    <svg {...props} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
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
                Stay in the loop with Queer Gharana.
              </h2>
            </div>

            <div className="max-w-md w-full">
              {/* TODO: Connect a real newsletter provider before enabling sign-ups. */}
              <div className="flex gap-0 w-full border border-white/20" aria-describedby="newsletter-status">
                <input
                  type="email"
                  placeholder="Sign-ups coming soon"
                  aria-label="Newsletter sign-up is not available yet"
                  disabled
                  className="flex-1 min-w-0 bg-transparent px-4 py-3 text-sm text-white placeholder-white/50 outline-none cursor-not-allowed"
                />
                <button
                  type="button"
                  disabled
                  className="px-5 py-3 bg-[#DB5E81] text-white/80 text-sm font-semibold whitespace-nowrap border-l border-white/10 cursor-not-allowed"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
                >
                  Coming soon
                </button>
              </div>
              <p id="newsletter-status" className="text-white/50 text-xs mt-3">
                Newsletter sign-ups aren&apos;t available yet. Follow us on social media for updates.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle — nav links */}
      <div className="border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4" aria-label="Queer Gharana">
                <div className="w-14 h-14 bg-white flex items-center justify-center flex-shrink-0">
                  <Image
                    src="/Queer-Gharana/queer-gharana-logo.png"
                    alt="Queer Gharana Logo"
                    width={70}
                    height={70}
                    unoptimized
                    className="w-14 h-14 object-contain"
                  />
                </div>
                <Image
                  src="/Queer-Gharana/QG_text.png"
                  alt="Queer Gharana Text Logo"
                  width={100}
                  height={90}
                  unoptimized
                  className="w-auto h-20 object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </Link>
              <p className="text-white/40 text-xs leading-relaxed max-w-[180px]">
                A welcoming, community-led LGBTQIA+ space in Navi Mumbai.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    title={s.label}
                    className="w-10 h-10 md:w-8 md:h-8 border border-white/20 flex items-center justify-center text-white/50 hover:border-[#DB5E81] hover:text-[#DB5E81] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5E81] focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-colors"
                  >
                    <SocialIcon icon={s.icon} />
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
