"use client";

import { useState } from "react";
import FormField from "@/components/ui/FormField";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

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

      <section className="py-16 lg:py-20 bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="py-10">
                  <div className="text-5xl mb-4">💌</div>
                  <h2 className="font-bold text-2xl text-black mb-2"
                    style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                    Message received!
                  </h2>
                  <p className="text-black/55">We&apos;ll get back to you within a few days.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="flex flex-col gap-5" noValidate
                >
                  <FormField as="input" label="Your name" type="text" placeholder="What should we call you?" required
                    value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: (e.target as HTMLInputElement).value }))} />
                  <FormField as="input" label="Email" type="email" placeholder="your@email.com" required
                    value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: (e.target as HTMLInputElement).value }))} />
                  <FormField as="textarea" label="Message" placeholder="What's on your mind?" required
                    value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: (e.target as HTMLTextAreaElement).value }))} />
                  <button type="submit" className="btn-mag btn-filled text-sm self-start">
                    Send message →
                  </button>
                </form>
              )}
            </div>

            {/* Other methods */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-6"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                Other ways to reach us
              </p>
              <div className="flex flex-col gap-0 border border-black">
                {[
                  { icon: "📧", label: "Email", value: "queergharana@gmail.com", href: "mailto:queergharana@gmail.com" },
                  { icon: "📸", label: "Instagram", value: "@queer.gharana", href: "https://www.instagram.com/queer.gharana/" },
                  { icon: "🐦", label: "Twitter / X", value: "@queer_gharana", href: "https://x.com/queer_gharana" },
                  { icon: "🧵", label: "Threads", value: "@queer.gharana", href: "https://www.threads.com/@queer.gharana" },
                  { icon: "📌", label: "Pinterest", value: "@queergharana", href: "https://in.pinterest.com/queergharana/" },
                  { icon: "▶️", label: "YouTube", value: "Queer Gharana", href: "https://www.youtube.com/channel/UC2giJUFcj49d_HMtxjprzuw" },
                ].map((m, i, methods) => (
                  <a key={m.label} href={m.href}
                    target={m.href.startsWith("http") ? "_blank" : undefined}
                    rel={m.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`group flex items-center gap-4 p-5 hover:bg-[#DB5E81] transition-colors duration-200 ${i < methods.length - 1 ? "border-b border-black" : ""}`}
                  >
                    <span className="text-2xl flex-shrink-0">{m.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-black/40 group-hover:text-white/60">{m.label}</p>
                      <p className="font-semibold text-black group-hover:text-white break-words">{m.value}</p>
                    </div>
                    <span className="ml-auto text-black/20 group-hover:text-white/60 text-lg">→</span>
                  </a>
                ))}
              </div>

              <div className="mt-6 p-5 border border-[#DB5E81] bg-[#DB5E81]/5">
                <p className="font-bold text-sm text-black mb-1"
                  style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                  Safety concern?
                </p>
                <p className="text-xs text-black/60 leading-relaxed">
                  Email{" "}
                  <a href="mailto:safety@queergharana.in" className="text-[#DB5E81] font-semibold hover:underline">
                    safety@queergharana.in
                  </a>{" "}
                  directly — monitored by two team members.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
