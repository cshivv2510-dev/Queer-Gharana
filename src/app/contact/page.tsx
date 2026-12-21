export default function ContactPage() {
  const socials = [
    { label: "Instagram", handle: "@queer.gharana", href: "https://www.instagram.com/queer.gharana/" },
    { label: "X", handle: "@queer_gharana", href: "https://x.com/queer_gharana" },
    { label: "Threads", handle: "@queer.gharana", href: "https://www.threads.com/@queer.gharana" },
    { label: "Pinterest", handle: "@queergharana", href: "https://in.pinterest.com/queergharana/" },
    { label: "YouTube", handle: "Queer Gharana", href: "https://www.youtube.com/channel/UC2giJUFcj49d_HMtxjprzuw" },
  ];

  const BrandIcon = ({ label }: { label: string }) => {
    const commonProps = {
      "aria-hidden": true,
      className: "h-5 w-5 shrink-0",
      viewBox: "0 0 24 24",
      fill: "currentColor",
    };

    if (label === "Instagram") {
      return (
        <svg {...commonProps} fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    }
    if (label === "X") {
      return (
        <svg {...commonProps}>
          <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.47 22H3.35l7.25-8.29L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.44 4.05H6.6L17.8 19.84Z" />
        </svg>
      );
    }
    if (label === "Threads") {
      return (
        <svg {...commonProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12.8 21.1c-4.9 0-8.2-3-8.2-7.8 0-4.7 3-8.1 7.7-8.1 4.1 0 7 2.5 7 6.3 0 3.5-2.1 5.7-5.2 5.7-2.7 0-4.4-1.6-4.4-3.8 0-2.1 1.5-3.6 3.7-3.6 1.9 0 3.2 1.2 3.2 3 0 1.5-.9 2.6-2.3 2.6" />
          <path d="M12.8 2.9c4.4 0 7.8 2.2 8.9 6.1M12.8 16.1c2.2 0 3.8-1.1 3.8-3.1 0-1.8-1.3-3-3.2-3-2.2 0-3.7 1.5-3.7 3.6 0 2.2 1.7 3.8 4.4 3.8 3.1 0 5.2-2.2 5.2-5.7" />
        </svg>
      );
    }
    if (label === "Pinterest") {
      return (
        <svg {...commonProps}>
          <path d="M12.1 2C6.6 2 3 5.9 3 10.7c0 3.1 1.2 5.8 3.7 6.8.4.2.8 0 .9-.5l.4-1.5c.1-.5.1-.6-.3-1.1-.8-.9-1.3-2-1.3-3.6 0-4.3 3.2-8.1 8.3-8.1 4.5 0 7 2.8 7 6.5 0 4.9-2.2 9.1-5.4 9.1-1.8 0-3.1-1.5-2.7-3.3.5-2.2 1.5-4.6 1.5-6.2 0-1.4-.8-2.6-2.3-2.6-1.8 0-3.3 1.9-3.3 4.4 0 1.6.5 2.7.5 2.7l-2.2 9c-.6 2.7-.1 6 0 6.3.1.2.3.3.4.1.2-.2 2.2-2.7 2.9-5.2l.9-3.5c.5.9 1.8 1.7 3.2 1.7 4.2 0 7.1-3.8 7.1-8.9C21 5.7 17.4 2 12.1 2Z" transform="scale(.9) translate(1.2 0)" />
        </svg>
      );
    }
    return (
      <svg {...commonProps}>
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  };

  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      <section className="border-b border-black py-16 lg:py-24 bg-black">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-[#DB5E81] text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            Get in touch
          </p>
          <h1 className="font-bold text-white leading-[0.9] tracking-[-0.04em]"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(2.5rem, 7vw, 6rem)" }}>
            Say{" "}
            <span style={{ WebkitTextStroke: "2px #DB5E81", color: "transparent", fontFamily: "'Clash Display', system-ui, sans-serif" }}>hello.</span>
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 lg:gap-16">
            <div className="border-t-4 border-[#DB5E81] pt-6 lg:pt-8">
              <p className="text-xs font-bold tracking-widest uppercase text-black/45 mb-4">
                Email Queer Gharana
              </p>
              <a
                href="mailto:queergharana@gmail.com"
                className="group inline-block text-xl sm:text-2xl lg:text-2xl font-bold leading-tight break-words text-[#DB5E81] hover:text-black transition-colors"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}
              >
                queergharana@gmail.com
                <span className="inline-block ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
              </a>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-black/55">
                Send us an email for general questions, collaborations and community enquiries.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-black/45 mb-4">
                Follow along
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-black">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-24 border-r border-b border-black p-5 flex flex-col justify-between hover:bg-[#DB5E81] hover:text-white transition-colors duration-200"
                  >
                    <span className="flex items-center gap-2.5 font-bold text-sm" style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                      <BrandIcon label={social.label} />
                      <span>{social.label}</span>
                    </span>
                    <span className="mt-4 flex items-center justify-between text-sm">
                      <span className="break-words">{social.handle}</span>
                      <span className="ml-3 text-lg" aria-hidden="true">↗</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
