import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safe Space Guidelines",
  description:
    "Queer Gharana's community conduct guidelines — what we expect of each other and how to report issues.",
};

export default function SafeSpaceGuidelinesPage() {
  const sections = [
    {
      num: "01",
      title: "Who this applies to",
      paragraphs: [
        "These guidelines apply to all Queer Gharana spaces — our events (in-person and online), our community channels, our social media, and any spaces where the Queer Gharana community gathers. Participants include attendees, volunteers, facilitators, and the organizing team.",
      ],
    },
    {
      num: "02",
      title: "Our commitments",
      paragraphs: [
        "We commit to creating spaces that are:",
      ],
      bullets: [
        "Welcoming to all queer identities — including but not limited to LGBTQ+ people of all gender identities, sexual orientations, and relationship structures.",
        "Respectful of intersecting identities — caste, class, race, religion, disability, age, and more all shape how people experience the world and our spaces.",
        "Accessible — we do our best to make events physically and digitally accessible, and will adapt based on community feedback.",
      ],
    },
    {
      num: "03",
      title: "What we don't tolerate",
      paragraphs: [
        "The following behaviors are not acceptable in Queer Gharana spaces:",
      ],
      bullets: [
        "Discrimination, harassment, or hate speech based on any aspect of identity.",
        "Outing someone's sexuality or gender identity without their explicit consent.",
        "Physical or sexual violence or the threat of it.",
        "Repeated unwanted contact after someone has asked to be left alone.",
        "Sharing photos, recordings, or identifying information about community members without consent.",
        "Performative allyship that centers non-queer comfort over queer safety.",
        "Retaliation against someone for reporting a concern or participating in the reporting process.",
      ],
    },
    {
      num: "04",
      title: "On consent",
      paragraphs: [
        "Consent matters in all interactions — physical, digital, and social. Don't assume you can hug someone, don't assume you can share someone's story, don't assume you know someone's pronouns. Ask. When in doubt, ask.",
        "Discrimination and harassment have no place in our community. Respect boundaries, consent, and the identities people share with you.",
      ],
    },
    {
      num: "05",
      title: "How to report",
      paragraphs: [
        "If you experience or witness behavior that violates these guidelines, we welcome you to report it. You can choose either reporting channel below:",
      ],
      bullets: [
        "At an event: speak to a volunteer or facilitator (identified with a Queer Gharana lanyard or badge).",
        "Anytime: email queergharana@gmail.com. This is Queer Gharana's official general contact address.",
      ],
    },
    {
      num: "06",
      title: "What happens when something is reported",
      paragraphs: [
        "All reports are taken seriously. Our response process:",
      ],
      steps: [
        "Acknowledge receipt within 24 hours.",
        "Gather information from all parties if appropriate and safe.",
        "Determine action — which may include a warning, removal from the event, or a ban from future events.",
        "Follow up with the person who reported.",
      ],
      closing:
        "We take the safety of the person who reported seriously. We will not share identifying information about reporters without their consent. We cannot promise absolute secrecy, and we ask that reporters share concerns through the official reporting channels.",
    },
  ];

  return (
    <>
      <section className="bg-black border-b border-black py-10 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#DB5E81]/10 text-[#DB5E81] text-xs font-display font-semibold mb-5">
            Community standards
          </span>
          <h1 className="font-display font-black text-white mb-4 lg:text-5xl">
            Safe Space Guidelines
          </h1>
          <p className="text-lg text-white/65 font-body leading-relaxed">
            Queer Gharana is committed to being a space where every queer
            person can show up as themselves without fear. These guidelines
            exist to make that real — not as rules, but as commitments we make
            to each other.
          </p>
          <p className="text-sm text-white/40 font-body mt-4">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10 lg:space-y-12">
            {sections.map((section) => (
              <div
                key={section.num}
                className={`border-l-4 border-[#DB5E81] pl-5 sm:pl-6 ${
                  section.num === "05"
                    ? "bg-[#DB5E81]/[0.06] border-y border-r border-[#DB5E81]/15 py-5 pr-5 sm:pr-6"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[#DB5E81] font-display font-black text-sm">{section.num}</span>
                  <h2 className="font-display font-bold text-xl text-black">{section.title}</h2>
                </div>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base text-black/70 font-body leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5 text-base text-black/70 font-body leading-relaxed">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.steps && (
                    <ol className="list-decimal space-y-2 pl-5 text-base text-black/70 font-body leading-relaxed">
                      {section.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  )}
                  {section.closing && (
                    <p className="text-base text-black/70 font-body leading-relaxed">
                      {section.closing}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 rounded-brand-lg bg-[#DB5E81]/8 border border-[#DB5E81]/15">
            <p className="font-display font-bold text-black mb-2">Questions or concerns?</p>
            <p className="text-sm text-black/65 font-body mb-3">
              Reach out anytime at{" "}
              <a href="mailto:queergharana@gmail.com" className="text-[#DB5E81] hover:underline">
                queergharana@gmail.com
              </a>
              {" "}with safety concerns. You can also approach a volunteer or facilitator at an event.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
