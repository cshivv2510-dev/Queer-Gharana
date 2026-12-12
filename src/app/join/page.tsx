"use client";

import { useState } from "react";
import Link from "next/link";
import FormField from "@/components/ui/FormField";

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", pronouns: "", city: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center border-b border-black bg-white">
        <div className="max-w-lg mx-auto px-5 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="font-bold text-4xl text-black mb-4"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            You&apos;re in, {form.name || "friend"}.
          </h1>
          <p className="text-black/55 leading-relaxed mb-8">
            Welcome to the Gharana. Check your inbox soon — and follow us on Instagram for real-time updates.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/events" className="btn-mag btn-filled text-sm">See events →</Link>
            <Link href="/resources" className="btn-mag btn-outline text-sm">Explore resources</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
      {/* Hero */}
      <section className="bg-[#DB5E81] border-b border-black py-16 lg:py-24">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <p className="text-white/60 text-xs font-bold tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
            Join us
          </p>
          <h1 className="font-bold text-white leading-[0.9] tracking-[-0.03em]"
            style={{ fontFamily: "'Clash Display', system-ui, sans-serif", fontSize: "clamp(2.5rem, 7vw, 6rem)" }}>
            Join the<br />
            <span style={{ WebkitTextStroke: "2px white", color: "transparent" }}>Gharana.</span>
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#fafafa]">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Benefits */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-8"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                What you get
              </p>
              <div className="flex flex-col gap-0 border border-black">
                {[
                  { icon: "📬", title: "Community newsletter", body: "Curated updates every two weeks — resources, events, blog posts." },
                  { icon: "🎟️", title: "Event access", body: "Early access to RSVPs and invite-only community gatherings." },
                  { icon: "📚", title: "Library Room invites", body: "Monthly book club links and reading guides." },
                ].map((b, i) => (
                  <div key={b.title} className={`p-6 flex gap-4 items-start ${i < 2 ? "border-b border-black" : ""}`}>
                    <span className="text-2xl flex-shrink-0">{b.icon}</span>
                    <div>
                      <h3 className="font-bold text-base mb-1"
                        style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                        {b.title}
                      </h3>
                      <p className="text-sm text-black/55 leading-relaxed">{b.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-black/30 mb-8"
                style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
                Sign up
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <FormField as="input" label="Your name" type="text" placeholder="What do we call you?" required
                  value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: (e.target as HTMLInputElement).value }))} />
                <FormField as="input" label="Email address" type="email" placeholder="your@email.com" required
                  value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: (e.target as HTMLInputElement).value }))} />
                <FormField as="input" label="Pronouns" type="text" placeholder="e.g. she/her, they/them…"
                  hint="Optional — helps us address you respectfully."
                  value={form.pronouns} onChange={(e) => setForm((f) => ({ ...f, pronouns: (e.target as HTMLInputElement).value }))} />
                <FormField as="select" label="City"
                  value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: (e.target as HTMLSelectElement).value }))}
                  options={[
                    { value: "", label: "Select your city (optional)" },
                    { value: "mumbai", label: "Mumbai" },
                    { value: "delhi", label: "Delhi / NCR" },
                    { value: "bengaluru", label: "Bengaluru" },
                    { value: "other", label: "Other city in India" },
                    { value: "outside", label: "Outside India" },
                  ]} />
                <button type="submit" className="btn-mag btn-filled w-full justify-center text-sm">
                  Join the Gharana →
                </button>
                <p className="text-xs text-black/35 text-center">
                  By signing up you agree to our{" "}
                  <Link href="/legal/privacy-policy" className="text-[#DB5E81] hover:underline">Privacy Policy</Link>
                  {" "}and{" "}
                  <Link href="/legal/safe-space-guidelines" className="text-[#DB5E81] hover:underline">Safe Space Guidelines</Link>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
