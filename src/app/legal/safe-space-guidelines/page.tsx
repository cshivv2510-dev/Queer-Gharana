import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Safe Space Guidelines",
  description:
    "Queer Gharana's community conduct guidelines — what we expect of each other and how to report issues.",
};

export default function SafeSpaceGuidelinesPage() {
  return (
    <>
      <section className="bg-black border-b border-black py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold mb-5">
            Community standards
          </span>
          <h1 className="font-display font-black text-white mb-4">
            Safe Space Guidelines
          </h1>
          <p className="text-lg text-white/65 font-body leading-relaxed">
            Queer Gharana is committed to being a space where every queer
            person can show up as themselves without fear. These guidelines
            exist to make that real — not as rules, but as commitments we make
            to each other.
          </p>
          <p className="text-sm text-white/40 font-body mt-4">Last updated: August 2026</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {[
              {
                num: "01",
                title: "Who this applies to",
                content: "These guidelines apply to all Queer Gharana spaces — our events (in-person and online), our community channels, our social media, and any spaces where the Queer Gharana community gathers. Participants include attendees, volunteers, facilitators, and the organizing team.",
              },
              {
                num: "02",
                title: "Our commitments",
                content: "We commit to creating spaces that are:\n\n• Welcoming to all queer identities — including but not limited to LGBTQ+ people of all gender identities, sexual orientations, and relationship structures.\n• Respectful of intersecting identities — caste, class, race, religion, disability, age, and more all shape how people experience the world and our spaces.\n• Accessible — we do our best to make events physically and digitally accessible, and will adapt based on community feedback.",
              },
              {
                num: "03",
                title: "What we don't tolerate",
                content: "The following behaviors are not acceptable in Queer Gharana spaces:\n\n• Discrimination, harassment, or hate speech based on any aspect of identity.\n• Outing someone's sexuality or gender identity without their explicit consent.\n• Physical or sexual violence or the threat of it.\n• Repeated unwanted contact after someone has asked to be left alone.\n• Sharing photos, recordings, or identifying information about community members without consent.\n• Performative allyship that centers non-queer comfort over queer safety.",
              },
              {
                num: "04",
                title: "On consent",
                content: "Consent matters in all interactions — physical, digital, and social. Don't assume you can hug someone, don't assume you can share someone's story, don't assume you know someone's pronouns. Ask. When in doubt, ask.",
              },
              {
                num: "05",
                title: "How to report",
                content: "If you experience or witness behavior that violates these guidelines:\n\n• At an event: speak to a volunteer or facilitator (identified with a Queer Gharana lanyard or badge).\n• Anytime: email safety@queergharana.in — this inbox is monitored by two people from the organizing team.\n• You can report anonymously via our contact form.",
              },
              {
                num: "06",
                title: "What happens when something is reported",
                content: "All reports are taken seriously. Our response process:\n\n1. Acknowledge receipt within 24 hours.\n2. Gather information from all parties if appropriate and safe.\n3. Determine action — which may include a warning, removal from the event, or a ban from future events.\n4. Follow up with the person who reported.\n\nWe take the safety of the person who reported seriously. We will not share identifying information about reporters without their consent.",
              },
            ].map((section) => (
              <div key={section.num} className="border-l-4 border-[#DB5E81] pl-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#DB5E81] font-display font-black text-sm">{section.num}</span>
                  <h2 className="font-display font-bold text-xl text-black">{section.title}</h2>
                </div>
                <div className="space-y-3">
                  {section.content.split("\n\n").map((para, i) => (
                    <p key={i} className="text-base text-black/70 font-body leading-relaxed whitespace-pre-line">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 rounded-brand-lg bg-[#DB5E81]/8 border border-[#DB5E81]/15">
            <p className="font-display font-bold text-black mb-2">Questions or concerns?</p>
            <p className="text-sm text-black/65 font-body mb-3">
              Reach out anytime at{" "}
              <a href="mailto:safety@queergharana.in" className="text-[#DB5E81] hover:underline">
                safety@queergharana.in
              </a>
              {" "}or via our{" "}
              <Link href="/contact" className="font-semibold text-black underline decoration-[#DB5E81] decoration-2 underline-offset-4 hover:text-[#DB5E81]">contact form</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
